import { getAjax } from '@/api/ajax'
import { isFailedApiResult, shouldDisplayApiError } from '@/api/processApiResponse'
import { showErrorByCode } from '@/commons/utils/apiErrors'
import { createFileViewItemsFromRaw } from '@/commons/composables/useFileViewItemActions'
import type { FileViewItem } from '@/commons/types/fileViewItem'

export interface ExpandMailZipFileParams {
  Hash: string
}

export async function expandMailZipFile(params: ExpandMailZipFileParams): Promise<FileViewItem[]> {
  const response = await getAjax().post({
    module: 'MailZipWebclientPlugin',
    method: 'ExpandFile',
    parameters: params,
  })

  if (isFailedApiResult(response.Result)) {
    if (shouldDisplayApiError(response.ErrorCode)) {
      showErrorByCode(response)
    }

    throw new Error('Expand ZIP attachment request failed')
  }

  return createFileViewItemsFromRaw(response.Result)
}
