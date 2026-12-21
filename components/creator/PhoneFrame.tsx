import type { ReactNode } from "react";

type PhoneFrameProps = {
  children: ReactNode;
};

// iPhone-style frame (black bezel, rounded corners, notch) around 9:16 content.
export default function PhoneFrame({ children }: PhoneFrameProps) {
  return (
    <div className="relative rounded-[2rem] bg-black p-1.5">
      <div
        aria-hidden="true"
        className="absolute left-1/2 top-3 z-10 h-4 w-1/3 -translate-x-1/2 rounded-full bg-black"
      />
      <div className="relative aspect-[9/16] w-full overflow-hidden rounded-[1.625rem] bg-lavender-50">
        {children}
      </div>
    </div>
  );
}
