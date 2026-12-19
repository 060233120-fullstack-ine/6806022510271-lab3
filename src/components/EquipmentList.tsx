// รายการอุปกรณ์ทั้งหมด
//
// CP1
//   - เขียน interface ListProps ที่มี items: Equipment[]
//   - คืน <ul> ที่ใช้ items.map สร้าง <EquipmentRow> ทีละชิ้น ใส่ key={item.id}
//
// CP2
//   - รับ onBorrow, onReturn, onRemove จาก App แล้วส่งต่อให้ EquipmentRow

import type { Equipment } from "../types";
import { EquipmentRow } from "./EquipmentRow";

interface ListProps {
  items: Equipment[];
  onBorrow: (id:number) => void;
  onReturn: (id:number) => void;
  onRemove: (id:number) => void;
}

export function EquipmentList({ items,onBorrow,onReturn,onRemove }: ListProps) {
  return <ul>
    {items.map((item) => (
      <EquipmentRow
      key={item.id} 
      item={item} 
      onBorrow={onBorrow}
      onReturn={onReturn}
      onRemove={onRemove}
      />
    ))}
  </ul>;
}

// CP1
//   - เขียน interface RowProps แล้วรับ { item }: RowProps
//   - แสดง "กล้อง · ว่าง" หรือ "โปรเจกเตอร์ · อาจารย์ยืม"
//   - ปุ่ม "ยืม" เมื่อว่าง หรือ "คืน" เมื่อถูกยืม และปุ่ม "ลบ" ทุกแถว
//   - import "./EquipmentRow.css" แล้วเลือก className เป็น "row free" หรือ "row busy"
//