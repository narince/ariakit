import * as Ariakit from "@ariakit/react";

export default function Example() {
  return (
    <Ariakit.DialogProvider>
      <Ariakit.DialogDisclosure>Show dialog</Ariakit.DialogDisclosure>
      <Ariakit.Dialog aria-label="Example" backdrop={false}>
        <button
          onClick={() =>
            document.body.style.setProperty("--example", "changed")
          }
        >
          Change body style
        </button>
        <Ariakit.DialogDismiss>Close</Ariakit.DialogDismiss>
      </Ariakit.Dialog>
    </Ariakit.DialogProvider>
  );
}
