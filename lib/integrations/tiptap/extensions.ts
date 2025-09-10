import { Extension } from '@tiptap/core'
import StarterKit from '@tiptap/starter-kit'
import Collaboration from '@tiptap/extension-collaboration'
import CollaborationCursor from '@tiptap/extension-collaboration-cursor'
import Placeholder from '@tiptap/extension-placeholder'
import TaskList from '@tiptap/extension-task-list'
import TaskItem from '@tiptap/extension-task-item'
import { Table } from '@tiptap/extension-table'
import { TableRow } from '@tiptap/extension-table-row'
import { TableHeader } from '@tiptap/extension-table-header'
import { TableCell } from '@tiptap/extension-table-cell'

export const getTiptapExtensions = (provider?: unknown, user?: unknown) => {
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const extensions: any[] = [
    StarterKit,
    Placeholder.configure({
      placeholder: 'Start writing your goal...',
    }),
    TaskList,
    TaskItem.configure({
      nested: true,
    }),
    Table.configure({
      resizable: true,
    }),
    TableRow,
    TableHeader,
    TableCell,
  ]

  // Add collaboration extensions if provider is available
  if (provider) {
    extensions.push(
      Collaboration.configure({
        // eslint-disable-next-line @typescript-eslint/no-explicit-any
        document: (provider as any).document,
      }),
      CollaborationCursor.configure({
        provider: provider,
        user: user || {
          name: 'Anonymous',
          color: '#f783ac',
        },
      })
    )
  }

  return extensions
}

// Custom extension for AI suggestions
export const AIAssistant = Extension.create({
  name: 'aiAssistant',

  addKeyboardShortcuts() {
    return {
      'Mod-j': () => {
        // Trigger AI assistant
        this.editor.commands.insertContent('🤖 AI Assistant activated...')
        return true
      },
    }
  },
})
