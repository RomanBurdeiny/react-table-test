import dayjs from 'dayjs';
import type { TableItem } from '../types/table';

export const formatDate = (date: string) => dayjs(date).format('DD.MM.YYYY');

export const filterItems = (items: TableItem[], search: string) => {
  const normalized = search.trim().toLowerCase();

  if (!normalized) {
    return items;
  }

  return items.filter((item) => {
    return (
      item.name.toLowerCase().includes(normalized) ||
      item.date.toLowerCase().includes(normalized) ||
      String(item.value).toLowerCase().includes(normalized) ||
      formatDate(item.date).toLowerCase().includes(normalized)
    );
  });
};