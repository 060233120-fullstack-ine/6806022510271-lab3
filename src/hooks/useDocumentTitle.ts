// custom hook สำหรับตั้งชื่อแท็บของเบราว์เซอร์ (CP4)
import { useEffect } from "react";

export function useDocumentTitle(title: string): void {
  useEffect(() => {
    document.title = title;
  }, [title]);
}
