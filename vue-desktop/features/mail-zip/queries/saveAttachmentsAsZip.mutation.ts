import { getAjax } from '@/api/ajax'
import { isFailedApiResult, shouldDisplayApiError } from '@/api/processApiResponse'
import { showErrorByCode } from '@/commons/utils/apiErrors'
import { downloadByUrl } from '@/commons/utils/downloadByUrl'
import { resolveWebclientActionUrl } from '@/commons/utils/resolveWebclientActionUrl'

export interface SaveAttachmentsAsZipParams {
  AccountID: number
  Attachments: string[]
}

interface SaveAttachmentsResult {
  Actions?: {
    download?: {
      url: string
    }
  }
}

export async function saveAttachmentsAsZip(params: SaveAttachmentsAsZipParams): Promise<void> {
  const response = await getAjax().post<SaveAttachmentsAsZipParams, SaveAttachmentsResult>({
    module: 'MailZipWebclientPlugin',
    method: 'SaveAttachments',
    parameters: params,
  })

  if (isFailedApiResult(response.Result)) {
    if (shouldDisplayApiError(response.ErrorCode)) {
      showErrorByCode(response)
    }

    throw new Error('Save attachments as ZIP failed')
  }

  const downloadUrl = response.Result?.Actions?.download?.url

  if (!downloadUrl) {
    throw new Error('No download URL in response')
  }

  downloadByUrl(resolveWebclientActionUrl(downloadUrl))
}
