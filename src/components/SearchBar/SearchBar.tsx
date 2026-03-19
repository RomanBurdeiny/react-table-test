import { Input } from 'antd';

type SearchBarProps = {
  value: string;
  onChange: (value: string) => void;
};

export const SearchBar = ({ value, onChange }: SearchBarProps) => {
  return (
    <Input.Search
      placeholder="Поиск по имени, дате или числу"
      allowClear
      value={value}
      onChange={(e) => onChange(e.target.value)}
    />
  );
};