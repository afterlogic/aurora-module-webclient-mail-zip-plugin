import { t } from '@/commons/i18n/i18n'
import { isServerModuleAvailable } from '@/commons/utils/settings'
import { showLoading, hideLoading } from '@/commons/composables/useReportPanel'
import { registerMailAttachmentsDownloadMethod } from '@/features/mail/utils/mailAttachmentsDownloadMethods'

import { saveAttachmentsAsZip } from './queries/saveAttachmentsAsZip.mutation'

export function registerDownloadAllAsZipIntegration(): () => void {
  if (!isServerModuleAvailable('MailZipWebclientPlugin')) {
    return () => undefined
  }

  return registerMailAttachmentsDownloadMethod({
    labelKey: 'MAILWEBCLIENT/ACTION_DOWNLOAD_ATTACHMENTS_ZIP',
    labelFallback: '...zip file',
    handler: async ({ accountId, attachments }) => {
      const hashes = attachments.map((attachment) => attachment.hash)

      try {
        showLoading(t('COREWEBCLIENT/INFO_LOADING'))

        await saveAttachmentsAsZip({
          AccountID: accountId,
          Attachments: hashes,
        })
      } catch {
        // Error feedback is handled inside the mutation.
      } finally {
        hideLoading()
      }
    },
  })
}
