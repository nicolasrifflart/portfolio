"use client";

import { Label, ListBox } from "@heroui/react";
import { Button, Popover, PopoverTrigger } from "@heroui/react";
import { Search } from 'lucide-react';
import { useState } from 'react';

export default function Filtre() {
  const [isOpen, setOpen] = useState(false);

  return (
    <div className="flex flex-col items-center gap-2">



      <Popover
        isOpen={isOpen}
        onOpenChange={setOpen}
      >
        <PopoverTrigger className="">
          <Button className="bg-[var(--text)]">
            {!isOpen ? <Search /> : <p>Projets</p>}
          </Button>
        </PopoverTrigger>
        <Popover.Content className="max-w-64">
          <Popover.Dialog className="bg-[var(--bg)] p-1 rounded-3xl">

            <ListBox aria-label="Options" className="w-full" selectionMode="single">
              <ListBox.Item id="1" textValue="Illustrations" className="hover:bg-[var(--hover)]/50">
                <Label>Illustrations</Label>
                <ListBox.ItemIndicator />
              </ListBox.Item>
              <ListBox.Item id="2" textValue="Livre Vivace" className="hover:bg-[var(--hover)]/50">
                <Label>Livre Vivace</Label>
                <ListBox.ItemIndicator />
              </ListBox.Item>
            </ListBox>
          </Popover.Dialog>
        </Popover.Content>
      </Popover>

    </div>
  );
}
