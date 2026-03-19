import { useMemo, useState } from 'react';
import { Button, Card, Flex, Typography, message } from 'antd';
import { PlusOutlined } from '@ant-design/icons';
import { ItemFormModal } from './components/ItemFormModal/ItemFormModal';
import { SearchBar } from './components/SearchBar/SearchBar';
import { TableView } from './components/TableView/TableView';
import type { ItemFormValues, TableItem } from './types/table';
import { filterItems } from './utils/tableHelpers';

const initialData: TableItem[] = [
  { id: crypto.randomUUID(), name: 'Анна', date: '2026-03-12', value: 15 },
  { id: crypto.randomUUID(), name: 'Иван', date: '2026-02-28', value: 100 },
  { id: crypto.randomUUID(), name: 'Мария', date: '2026-01-15', value: 42 },
];

function App() {
  const [items, setItems] = useState<TableItem[]>(initialData);
  const [search, setSearch] = useState('');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingItem, setEditingItem] = useState<TableItem | null>(null);
  const [messageApi, contextHolder] = message.useMessage();

  const filteredItems = useMemo(() => {
    return filterItems(items, search);
  }, [items, search]);

  const openCreateModal = () => {
    setEditingItem(null);
    setIsModalOpen(true);
  };

  const openEditModal = (item: TableItem) => {
    setEditingItem(item);
    setIsModalOpen(true);
  };

  const closeModal = () => {
    setEditingItem(null);
    setIsModalOpen(false);
  };

  const handleSubmit = (values: ItemFormValues) => {
    if (editingItem) {
      setItems((prev) =>
        prev.map((item) =>
          item.id === editingItem.id
            ? {
                ...item,
                name: values.name,
                date: values.date,
                value: values.value,
              }
            : item
        )
      );

      messageApi.success('Запись обновлена');
    } else {
      const newItem: TableItem = {
        id: crypto.randomUUID(),
        name: values.name,
        date: values.date,
        value: values.value,
      };

      setItems((prev) => [newItem, ...prev]);
      messageApi.success('Запись добавлена');
    }

    closeModal();
  };

  const handleDelete = (id: string) => {
    setItems((prev) => prev.filter((item) => item.id !== id));
    messageApi.success('Запись удалена');
  };

  return (
    <>
      {contextHolder}

      <div
        style={{
          minHeight: '100vh',
          background: '#f5f5f5',
          padding: '32px 16px',
        }}
      >
        <Card
          style={{
            maxWidth: 1100,
            margin: '0 auto',
            borderRadius: 16,
          }}
        >
          <Flex vertical gap={16}>
            <Typography.Title level={2} style={{ margin: 0 }}>
              Тестовое задание: CRUD-таблица
            </Typography.Title>

            <Flex
              justify="space-between"
              align="center"
              gap={12}
              wrap="wrap"
            >
              <div style={{ flex: 1, minWidth: 260 }}>
                <SearchBar value={search} onChange={setSearch} />
              </div>

              <Button
                type="primary"
                icon={<PlusOutlined />}
                onClick={openCreateModal}
              >
                Добавить
              </Button>
            </Flex>

            <TableView
              items={filteredItems}
              onEdit={openEditModal}
              onDelete={handleDelete}
            />
          </Flex>
        </Card>
      </div>

      <ItemFormModal
        open={isModalOpen}
        initialValues={editingItem}
        onCancel={closeModal}
        onSubmit={handleSubmit}
      />
    </>
  );
}

export default App;