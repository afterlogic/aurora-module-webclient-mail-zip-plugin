import { isServerModuleAvailable } from '@/commons/utils/settings'
import { registerFileViewExpandProvider } from '@/commons/utils/fileViewExpandRegistry'
import type { FileViewItem } from '@/commons/types/fileViewItem'

import { expandMailZipFile } from './queries/expandMailZipFile.mutation'

export function registerMailZipFileViewExpand(): () => void {
  if (!isServerModuleAvailable('MailZipWebclientPlugin')) {
    return () => undefined
  }

  return registerFileViewExpandProvider({
    id: 'mail-zip',
    matches: (file: FileViewItem) => file.extension === 'zip',
    expand: (file: FileViewItem) => expandMailZipFile({ Hash: file.hash }),
  })
}
