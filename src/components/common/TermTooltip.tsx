import React from 'react';
import * as Dialog from '@radix-ui/react-dialog';

interface Props {
  term: string;
  description: string;
  children?: React.ReactNode;
}

export const TermTooltip = ({ term, description, children }: Props) => (
  <Dialog.Root>
    <Dialog.Trigger asChild>
      {children ?? (
        <button
          type="button"
          className="underline decoration-green-400 cursor-pointer text-inherit font-inherit"
        >
          {term}
        </button>
      )}
    </Dialog.Trigger>

    <Dialog.Portal>
      <Dialog.Overlay className="fixed inset-0 bg-black/40" />
      <Dialog.Content className="fixed left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[calc(100%-2rem)] max-w-sm bg-white rounded-2xl p-6 shadow-xl">
        <div className="flex items-start justify-between mb-3">
          <Dialog.Title className="font-bold text-slate-900 text-base">
            {term}
          </Dialog.Title>
          <Dialog.Close className="text-slate-400 hover:text-slate-600 leading-none text-xl">
            ×
          </Dialog.Close>
        </div>
        <Dialog.Description className="text-sm text-slate-600 leading-relaxed">
          {description}
        </Dialog.Description>
      </Dialog.Content>
    </Dialog.Portal>
  </Dialog.Root>
);
