import { useState, useCallback } from 'react'
import { supabase } from '../services/supabaseClient'
import type { Exhibition, ExhibitionItem, ExhibitionSummary } from '../types'

export function useExhibition() {
  const [exhibition, setExhibition] = useState<Exhibition | null>(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  // 创建新展览
  const createExhibition = useCallback(async (
    title: string,
    description: string,
    items: Array<{ title: string; description: string; imageFile?: File }>,
    layout_style: Exhibition['layout_style'],
    exhibition_intro?: string
  ) => {
    setLoading(true)
    setError(null)

    try {
      // 创建展览
      const { data: exhibitionData, error: exhibitionError } = await supabase
        .from('exhibitions')
        .insert({
          title,
          description,
          exhibition_intro,
          layout_style,
          created_at: new Date().toISOString(),
          updated_at: new Date().toISOString()
        })
        .select()

      if (exhibitionError) throw exhibitionError

      const exhibitionId = exhibitionData[0]?.id
      if (!exhibitionId) throw new Error('Failed to create exhibition')

      const uploadImage = async (exhibitionId: string, index: number, imageFile?: File) => {
        if (!imageFile) return undefined

        const fileExt = imageFile.name.split('.').pop() || 'jpg'
        const filePath = `${exhibitionId}/${Date.now()}-${index}.${fileExt}`
        const { error: uploadError } = await supabase
          .storage
          .from('exhibitions')
          .upload(filePath, imageFile, { upsert: false })

        if (uploadError) {
          // 图片上传失败不阻塞展览创建，只记录并继续
          console.error('Image upload failed:', uploadError.message)
          return undefined
        }

        const { data } = supabase
          .storage
          .from('exhibitions')
          .getPublicUrl(filePath)

        return data.publicUrl
      }

      // 创建展览项目（包含可选图片）
      const itemsWithExhibitionId = await Promise.all(items.map(async (item, index) => ({
        title: item.title,
        description: item.description,
        image_url: await uploadImage(exhibitionId, index, item.imageFile),
        exhibition_id: exhibitionId,
        order_index: index
        // 不包含临时id，让Supabase自动生成UUID
      })))

      const { data: itemsData, error: itemsError } = await supabase
        .from('exhibition_items')
        .insert(itemsWithExhibitionId)
        .select()

      if (itemsError) throw itemsError

      const newExhibition: Exhibition = {
        id: exhibitionId,
        title,
        description,
        exhibition_intro,
        layout_style,
        items: itemsData || [],
        created_at: new Date().toISOString(),
        updated_at: new Date().toISOString()
      }

      setExhibition(newExhibition)
      setLoading(false)
      return newExhibition
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'Unknown error'
      setError(errorMessage)
      setLoading(false)
      throw err
    }
  }, [])

  // 获取展览
  const fetchExhibition = useCallback(async (id: string) => {
    setLoading(true)
    setError(null)

    try {
      const { data: exhibitionData, error: exhibitionError } = await supabase
        .from('exhibitions')
        .select('*')
        .eq('id', id)
        .single()

      if (exhibitionError) throw exhibitionError

      const { data: itemsData, error: itemsError } = await supabase
        .from('exhibition_items')
        .select('*')
        .eq('exhibition_id', id)
        .order('order_index', { ascending: true })

      if (itemsError) throw itemsError

      const fetchedExhibition: Exhibition = {
        ...exhibitionData,
        items: itemsData
      }

      setExhibition(fetchedExhibition)
      setLoading(false)
      return fetchedExhibition
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'Unknown error'
      setError(errorMessage)
      setLoading(false)
      throw err
    }
  }, [])

  const listExhibitions = useCallback(async (): Promise<ExhibitionSummary[]> => {
    const { data, error: listError } = await supabase
      .from('exhibitions')
      .select('id,title,description,exhibition_intro,layout_style,created_at,updated_at')
      .order('created_at', { ascending: false })
      .limit(50)

    if (listError) throw listError
    return (data || []) as ExhibitionSummary[]
  }, [])

  // 更新展览布局风格
  const updateLayoutStyle = useCallback(async (
    id: string,
    layout_style: Exhibition['layout_style']
  ) => {
    setLoading(true)
    setError(null)

    try {
      const { error: updateError } = await supabase
        .from('exhibitions')
        .update({
          layout_style,
          updated_at: new Date().toISOString()
        })
        .eq('id', id)

      if (updateError) throw updateError

      if (exhibition && exhibition.id === id) {
        setExhibition({
          ...exhibition,
          layout_style,
          updated_at: new Date().toISOString()
        })
      }

      setLoading(false)
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'Unknown error'
      setError(errorMessage)
      setLoading(false)
      throw err
    }
  }, [exhibition])

  // 更新展览项目
  const updateItem = useCallback(async (
    itemId: string,
    updates: Partial<ExhibitionItem>
  ) => {
    setLoading(true)
    setError(null)

    try {
      const { error: updateError } = await supabase
        .from('exhibition_items')
        .update(updates)
        .eq('id', itemId)

      if (updateError) throw updateError

      if (exhibition) {
        setExhibition({
          ...exhibition,
          items: exhibition.items.map(item =>
            item.id === itemId ? { ...item, ...updates } : item
          ),
          updated_at: new Date().toISOString()
        })
      }

      setLoading(false)
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'Unknown error'
      setError(errorMessage)
      setLoading(false)
      throw err
    }
  }, [exhibition])

  // 删除展览项目
  const deleteItem = useCallback(async (itemId: string) => {
    setLoading(true)
    setError(null)

    try {
      const { error: deleteError } = await supabase
        .from('exhibition_items')
        .delete()
        .eq('id', itemId)

      if (deleteError) throw deleteError

      if (exhibition) {
        setExhibition({
          ...exhibition,
          items: exhibition.items.filter(item => item.id !== itemId),
          updated_at: new Date().toISOString()
        })
      }

      setLoading(false)
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'Unknown error'
      setError(errorMessage)
      setLoading(false)
      throw err
    }
  }, [exhibition])

  return {
    exhibition,
    loading,
    error,
    createExhibition,
    fetchExhibition,
    listExhibitions,
    updateLayoutStyle,
    updateItem,
    deleteItem,
    setExhibition
  }
}
