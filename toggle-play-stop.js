(() => {
    const button = document.querySelector('[aria-label="Play article text"], [aria-label="Stop playing article text"]');
  
    for (const type of ["mousedown", "mouseup"]) {
      button.dispatchEvent(
        new MouseEvent(type, {
          bubbles: true,
          cancelable: true,
          composed: true,
        })
      );
    }
  })();