(() => {
  const button = document.querySelector('[aria-label="Read Aloud Mode"]');

  for (const type of ["mousedown", "mouseup"]) {
    button.dispatchEvent(
      new MouseEvent(type, {
        bubbles: true,
        cancelable: true,
        composed: true,
      })
    );
  }

  const modalCloseButton = document.querySelector('[aria-label="Close Dialog"]');
  if (modalCloseButton) {
    modalCloseButton.click();
  }
})();