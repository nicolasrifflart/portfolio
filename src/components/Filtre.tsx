import { Button, Label, ListBox, Popover } from '@heroui/react'
import { Search } from 'lucide-react'
import { useState } from 'react'
import type { Categorie } from '../data.ts'

const options: { id: Categorie; nom: string }[] = [
  { id: 'tout', nom: 'Tout' },
  { id: 'illustrations', nom: 'Illustrations' },
  { id: 'vivace', nom: 'Livre Vivace' },
]

export type PropsFiltre = { filtre: Categorie; onChange: (filtre: Categorie) => void }

export default function Filtre({ filtre, onChange }: PropsFiltre) {
  const [ouvert, setOuvert] = useState(false)

  return (
    <Popover isOpen={ouvert} onOpenChange={setOuvert}>
      <Button aria-label="Filtrer les projets" className="bg-[var(--text)] lg:mt-6">
        {ouvert ? 'Projets' : <Search />}
      </Button>
      <Popover.Content className="w-64">
        <Popover.Dialog className="rounded-3xl bg-[var(--bg)] p-1">
          <ListBox
            aria-label="Projets"
            selectionMode="single"
            disallowEmptySelection
            selectedKeys={[filtre]}
            onSelectionChange={(cles) => {
              if (cles === 'all') return
              onChange([...cles][0] as Categorie)
              setOuvert(false)
            }}
          >
            {options.map(({ id, nom }) => (
              <ListBox.Item key={id} id={id} textValue={nom} className="hover:bg-[var(--hover)]/50">
                <Label>{nom}</Label>
                <ListBox.ItemIndicator />
              </ListBox.Item>
            ))}
          </ListBox>
        </Popover.Dialog>
      </Popover.Content>
    </Popover>
  )
}
