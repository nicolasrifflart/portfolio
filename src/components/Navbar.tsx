"use client";

import { Label, ListBox } from "@heroui/react";

export default function Navbar() {
  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  return (
    <div className="flex flex-col items-center gap-2">
      <button className="w-30 h-30 flex items-center justify-center group" onClick={scrollToTop}>
        <img src="logo.svg" alt="Logo" className="h-full w-full group-hover:hidden" />
        <img src="logoHover.svg" alt="Logo hover" className="h-full w-full hidden group-hover:block" />
      </button>

      <button className="w-12 h-12 flex items-center justify-center mb-3 group cursor-pointer"
        onClick={() => window.open("https://www.instagram.com/nicolas.rifflart/", "_blank", "noopener,noreferrer")}>
        <img src="instagram.svg" alt="Instagram" className="h-full w-full object-contain group-hover:hidden" />
        <img src="instagramHover.svg" alt="Instagram hover" className="h-full w-full object-contain hidden group-hover:block" />
      </button>

      <button
        className="text-3xl hover:text-[var(--hover)] transition-colors duration-200 mb-3 cursor-pointer"
        onClick={() => window.open("https://nicolasrifflartcv.tiiny.site", "_blank", "noopener,noreferrer")}>
        CV
      </button>

      <ListBox aria-label="Options" className="w-full rounded-xl border border-4 border-black-200" selectionMode="single">
        <ListBox.Item id="1" textValue="Option1" className="hover:bg-[var(--hover)]/50">
          <Label>Option1</Label>
          <ListBox.ItemIndicator />
        </ListBox.Item>
        <ListBox.Item id="2" textValue="Option2" className="hover:bg-[var(--hover)]/50">
          <Label>Option2</Label>
          <ListBox.ItemIndicator />
        </ListBox.Item>
        <ListBox.Item id="3" textValue="Option3" className="hover:bg-[var(--hover)]/50">
          <Label>Option3</Label>
          <ListBox.ItemIndicator />
        </ListBox.Item>
      </ListBox>

    </div>
  );
}
