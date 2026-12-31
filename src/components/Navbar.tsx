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

      <button className="w-25 h-25 flex items-center justify-center mb-3 group"
        onClick={() => window.open("https://www.instagram.com/nicolas.rifflart/", "_blank", "noopener,noreferrer")}>
        <img src="instagram.svg" alt="Instagram" className="h-full w-full object-contain group-hover:hidden" />
        <img src="instagramHover.svg" alt="Instagram hover" className="h-full w-full hidden group-hover:block" />
      </button>

      <button
        className="text-4xl hover:text-[var(--hover)] transition-colors duration-300 mb-3"
        onClick={() => window.open("https://nicolasrifflartcv.tiiny.site", "_blank", "noopener,noreferrer")}>
        CV
      </button>

      <ListBox aria-label="Options" className="w-full" selectionMode="single">
        <ListBox.Item id="1" textValue="Option1">
          <Label>Option1</Label>
          <ListBox.ItemIndicator />
        </ListBox.Item>
        <ListBox.Item id="2" textValue="Option2">
          <Label>Option2</Label>
          <ListBox.ItemIndicator />
        </ListBox.Item>
        <ListBox.Item id="3" textValue="Option3">
          <Label>Option3</Label>
          <ListBox.ItemIndicator />
        </ListBox.Item>
      </ListBox>

    </div>
  );
}
