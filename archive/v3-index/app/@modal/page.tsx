// Navigating (client-side) to "/" empties the modal slot, which closes any open sheet.
// Without this, a parallel slot keeps showing its last page on soft navigation.
export default function ModalHome() {
  return null;
}
