import { Button, Popconfirm, Space, Table } from 'antd';
import type { ColumnsType } from 'antd/es/table';
import { DeleteOutlined, EditOutlined } from '@ant-design/icons';
import dayjs from 'dayjs';
import type { TableItem } from '../../types/table';
import { formatDate } from '../../utils/tableHelpers';

type TableViewProps = {
  items: TableItem[];
  onEdit: (item: TableItem) => void;
  onDelete: (id: string) => void;
};

export const TableView = ({ items, onEdit, onDelete }: TableViewProps) => {
  const columns: ColumnsType<TableItem> = [
    {
      title: 'Имя',
      dataIndex: 'name',
      key: 'name',
      sorter: (a, b) => a.name.localeCompare(b.name),
      width: '30%',
    },
    {
      title: 'Дата',
      dataIndex: 'date',
      key: 'date',
      render: (_, record) => formatDate(record.date),
      sorter: (a, b) => dayjs(a.date).valueOf() - dayjs(b.date).valueOf(),
      width: '25%',
    },
    {
      title: 'Числовое значение',
      dataIndex: 'value',
      key: 'value',
      sorter: (a, b) => a.value - b.value,
      width: '25%',
    },
    {
      title: 'Действия',
      key: 'actions',
      width: '20%',
      render: (_, record) => (
        <Space>
          <Button
            type="text"
            icon={<EditOutlined />}
            onClick={() => onEdit(record)}
          />
          <Popconfirm
            title="Удалить запись?"
            description="Это действие нельзя отменить"
            okText="Удалить"
            cancelText="Отмена"
            onConfirm={() => onDelete(record.id)}
          >
            <Button danger type="text" icon={<DeleteOutlined />} />
          </Popconfirm>
        </Space>
      ),
    },
  ];

  return (
    <Table
      rowKey="id"
      columns={columns}
      dataSource={items}
      pagination={{ pageSize: 5 }}
      scroll={{ x: 700 }}
      locale={{ emptyText: 'Нет данных' }}
    />
  );
};