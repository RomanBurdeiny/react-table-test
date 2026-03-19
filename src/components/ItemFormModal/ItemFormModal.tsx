import { useEffect } from 'react';
import { Button, DatePicker, Form, Input, InputNumber, Modal } from 'antd';
import dayjs, { Dayjs } from 'dayjs';
import type { ItemFormValues, TableItem } from '../../types/table';

type FormFields = {
  name: string;
  date: Dayjs;
  value: number;
};

type ItemFormModalProps = {
  open: boolean;
  initialValues: TableItem | null;
  onCancel: () => void;
  onSubmit: (values: ItemFormValues) => void;
};

export const ItemFormModal = ({
  open,
  initialValues,
  onCancel,
  onSubmit,
}: ItemFormModalProps) => {
  const [form] = Form.useForm<FormFields>();

  useEffect(() => {
    if (!open) return;

    if (initialValues) {
      form.setFieldsValue({
        name: initialValues.name,
        date: dayjs(initialValues.date),
        value: initialValues.value,
      });
    } else {
      form.resetFields();
    }
  }, [form, initialValues, open]);

  const handleFinish = (values: FormFields) => {
    onSubmit({
      name: values.name.trim(),
      date: values.date.format('YYYY-MM-DD'),
      value: Number(values.value),
    });

    form.resetFields();
  };

  const title = initialValues ? 'Редактировать запись' : 'Добавить запись';

  return (
    <Modal
      open={open}
      title={title}
      onCancel={() => {
        form.resetFields();
        onCancel();
      }}
      footer={null}
      destroyOnHidden
    >
      <Form
        form={form}
        layout="vertical"
        onFinish={handleFinish}
        requiredMark={false}
      >
        <Form.Item
          label="Имя"
          name="name"
          rules={[
            { required: true, message: 'Введите имя' },
            { min: 2, message: 'Минимум 2 символа' },
            {
              validator: async (_, value) => {
                if (typeof value !== 'string' || value.trim().length < 2) {
                  throw new Error('Имя должно содержать минимум 2 символа');
                }
              },
            },
          ]}
        >
          <Input placeholder="Введите имя" maxLength={50} />
        </Form.Item>

        <Form.Item
          label="Дата"
          name="date"
          rules={[{ required: true, message: 'Выберите дату' }]}
        >
          <DatePicker style={{ width: '100%' }} format="DD.MM.YYYY" />
        </Form.Item>

        <Form.Item
          label="Числовое значение"
          name="value"
          rules={[
            { required: true, message: 'Введите числовое значение' },
            {
              validator: async (_, value) => {
                if (value === undefined || value === null || Number.isNaN(value)) {
                  throw new Error('Введите корректное число');
                }
              },
            },
          ]}
        >
          <InputNumber
            style={{ width: '100%' }}
            placeholder="Введите число"
          />
        </Form.Item>

        <Form.Item style={{ marginBottom: 0 }}>
          <div style={{ display: 'flex', justifyContent: 'flex-end', gap: 8 }}>
            <Button
              onClick={() => {
                form.resetFields();
                onCancel();
              }}
            >
              Отмена
            </Button>
            <Button type="primary" htmlType="submit">
              Сохранить
            </Button>
          </div>
        </Form.Item>
      </Form>
    </Modal>
  );
};