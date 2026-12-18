import { useRef, useState } from 'react';
export function useKeepsakeExport(strip: boolean, notify: (s: string) => void) {
  const ref = useRef<HTMLDivElement>(null),
    [busy, set] = useState(false);
  async function save() {
    const node = ref.current;
    if (!node || busy) return;
    set(true);
    try {
      const { toPng } = await import('html-to-image');
      await Promise.all([
        document.fonts.ready,
        ...Array.from(node.querySelectorAll('img'), (img) => img.decode()),
      ]);
      const options = {
        canvasWidth: strip ? 640 : 1080,
        canvasHeight: strip ? 2240 : 1920,
        pixelRatio: 1,
        style: { transform: 'none', animation: 'none' },
      };
      const a = document.createElement('a');
      if (
        /AppleWebKit/.test(navigator.userAgent) &&
        !/Chrome/.test(navigator.userAgent)
      )
        await toPng(node, options);
      a.href = await toPng(node, options);
      a.download = strip ? 'Ngan-Studio.png' : 'Kim-Ngan-25-12.png';
      a.click();
      if (/iPhone|iPad|Zalo|FBAN|FBAV|; wv\)/i.test(navigator.userAgent)) {
        const dialog = document.createElement('dialog');
        dialog.className = 'hp-save';
        const preview = new Image();
        preview.src = a.href;
        preview.alt = 'Thiệp sinh nhật Ngân';
        const close = document.createElement('button');
        close.textContent = 'Đóng';
        close.onclick = () => dialog.close();
        dialog.append('Nhấn giữ ảnh để lưu vào máy', preview, close);
        dialog.onclose = () => dialog.remove();
        node.closest('main')?.append(dialog);
        dialog.showModal();
      }
    } catch {
      notify('Chưa lưu được ảnh. Ngân thử lại hoặc chụp màn hình nhé.');
    } finally {
      set(false);
    }
  }
  return { ref, save, busy };
}
