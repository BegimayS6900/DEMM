import React, { useContext, useState, useEffect } from 'react';
import {
    Card,
    Avatar,
    Typography,
    Button,
    Spin,
    Empty,
    Descriptions,
    Modal,
    Form,
    Input,
    message,
    Grid, // <--- ДОБАВЛЕНО ДЛЯ АДАПТИВНОСТИ
} from 'antd';
import {
    UserOutlined,
    EditOutlined,
    PhoneOutlined,
    HomeOutlined,
    CreditCardOutlined,
    PictureOutlined,
    ShoppingOutlined,
} from '@ant-design/icons';
import { AuthContext } from '../../context/AuthContext';
import { OrderContext } from '../../context/OrderContext';
import { useNavigate } from 'react-router-dom';
import { useTranslation } from "react-i18next";

const { Title, Text } = Typography;
const { useBreakpoint } = Grid; // <--- ХУК ДЛЯ АДАПТИВНОСТИ
const PROFILE_DATA_STORAGE_KEY = 'userProfileExtraData';

const ProfilePage = () => {
    const screens = useBreakpoint(); // <--- ПОЛУЧАЕМ БРЕЙКПОИНТЫ
    const { t } = useTranslation('translation');
    const { user, loading, logout, isAuthenticated } = useContext(AuthContext);
    const { orders, clearOrders } = useContext(OrderContext);
    const navigate = useNavigate();
    const [isModalVisible, setIsModalVisible] = useState(false);
    const [form] = Form.useForm();

    const [extraData, setExtraData] = useState({
        address: '',
        phone: '',
        paymentCard: '',
        avatarUrl: '',
    });

    useEffect(() => {
        if (user && user.id) {
            const savedData = localStorage.getItem(`${PROFILE_DATA_STORAGE_KEY}_${user.id}`);
            if (savedData) {
                setExtraData(JSON.parse(savedData));
            } else {
                setExtraData({ address: '', phone: '', paymentCard: '', avatarUrl: '' });
            }
        }
    }, [user]);

    if (!isAuthenticated && !loading) {
        navigate('/login');
        return null;
    }

    if (loading) {
        return (
            <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', minHeight: '80vh' }}>
                <Spin size="large" tip={t('profile.loading')} />
            </div>
        );
    }

    if (!user) {
        return (
            <div style={{ padding: '50px', textAlign: 'center' }}>
                <Empty description={t('profile.dataNotFound')} />
                <Button type="primary" onClick={() => navigate('/login')} style={{ marginTop: 20 }}>
                    {t('profile.goToLogin')}
                </Button>
            </div>
        );
    }

    const currentAvatar = extraData.avatarUrl || user.avatar;

    const showModal = () => {
        form.setFieldsValue(extraData);
        setIsModalVisible(true);
    };

    const handleOk = () => {
        form.validateFields()
            .then((values) => {
                const newExtraData = { ...extraData, ...values };
                setExtraData(newExtraData);
                localStorage.setItem(`${PROFILE_DATA_STORAGE_KEY}_${user.id}`, JSON.stringify(newExtraData));
                message.success(t('profile.successUpdate'));
                setIsModalVisible(false);
            })
            .catch((info) => {
                console.log('Validate Failed:', info);
            });
    };

    const handleCancel = () => {
        setIsModalVisible(false);
    };

    // АДАПТИВНЫЕ СТИЛИ
    const pagePadding = screens.md ? '50px' : '20px'; // 768px и выше: 50px, ниже: 20px
    const profileCardMargin = screens.md ? '0 auto' : '0';
    const orderCardMargin = screens.md ? '40px auto 0' : '20px 0 0';

    return (
        <div style={{ padding: pagePadding, background: '#f0f2f5', minHeight: '80vh' }}>
            {/* --- Блок профиля --- */}
            <Card
                title={
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                        <Title level={screens.sm ? 3 : 4} style={{ margin: 0 }}> {/* Адаптивный заголовок */}
                            {t('profile.title')}
                        </Title>
                        <Button
                            icon={<EditOutlined />}
                            onClick={showModal}
                            type="primary"
                            size={screens.sm ? 'middle' : 'small'} // Адаптивный размер кнопки
                            style={{ background: '#213F74', borderColor: '#213F74' }}
                        >
                            {screens.sm && t('profile.editButton')} {/* Скрываем текст на 360px */}
                        </Button>
                    </div>
                }
                style={{
                    maxWidth: 800,
                    margin: profileCardMargin,
                    boxShadow: '0 4px 12px rgba(0, 0, 0, 0.1)',
                    borderRadius: 12,
                }}
            >
                <div style={{ textAlign: 'center', marginBottom: 30 }}>
                    <Avatar
                        size={screens.sm ? 100 : 80} // Адаптивный размер аватара
                        src={currentAvatar}
                        icon={<UserOutlined />}
                        style={{ border: '4px solid #213F74' }}
                    />
                    <Title level={screens.sm ? 4 : 5} style={{ marginTop: 15 }}> {/* Адаптивный заголовок */}
                        {user.name}
                    </Title>
                    <Text type="secondary">{user.email}</Text>
                </div>

                <Descriptions 
                    bordered 
                    column={1} 
                    size={screens.sm ? "middle" : "small"} // Адаптивный размер Descriptions
                    title={t('profile.dataTitle')}
                >
                    <Descriptions.Item label={t('profile.labelPhone')}>
                        <Text strong>{extraData.phone || t('profile.notSpecified')}</Text>
                        {!extraData.phone && <Text type="danger" style={{ marginLeft: 8 }}> {t('profile.requiredToFill')}</Text>}
                    </Descriptions.Item>
                    <Descriptions.Item label={t('profile.labelAddress')}>
                        <Text strong>{extraData.address || t('profile.notSpecified')}</Text>
                        {!extraData.address && <Text type="danger" style={{ marginLeft: 8 }}> {t('profile.requiredToFill')}</Text>}
                    </Descriptions.Item>
                    <Descriptions.Item label={t('profile.labelCard')}>
                        <Text strong>
                            {extraData.paymentCard
                                ? `**** **** **** ${extraData.paymentCard.slice(-4)}`
                                : t('profile.notLinked')}
                        </Text>
                        {!extraData.paymentCard && <Text type="danger" style={{ marginLeft: 8 }}> {t('profile.recommended')}</Text>}
                    </Descriptions.Item>
                </Descriptions>

                <Button type="default" danger onClick={logout} style={{ width: '100%', marginTop: 30 }}>
                    {t('profile.logoutButton')}
                </Button>
            </Card>

            {/* --- Блок истории заказов --- */}
            <Card
                title={
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                        <span style={{ fontSize: screens.sm ? 18 : 16, fontWeight: 600, color: '#213F74' }}> {/* Адаптивный размер текста */}
                            <ShoppingOutlined /> {t('orders.title')}
                        </span>
                        {orders.length > 0 && (
                            <Button type="link" danger onClick={clearOrders} size={screens.sm ? 'middle' : 'small'}>
                                {t('orders.clearHistory')}
                            </Button>
                        )}
                    </div>
                }
                style={{
                    maxWidth: 800,
                    margin: orderCardMargin,
                    boxShadow: '0 4px 12px rgba(0, 0, 0, 0.1)',
                    borderRadius: 12,
                    padding: screens.sm ? 16 : 8, // Адаптивный padding
                }}
            >
                {orders.length === 0 ? (
                    <Empty description={t('orders.empty')} />
                ) : (
                    <div style={{ display: 'flex', flexDirection: 'column', gap: screens.sm ? 20 : 15 }}> {/* Адаптивный gap */}
                        {orders.map((order) => (
                            <div
                                key={order.id}
                                style={{
                                    border: '1px solid #e0e0e0',
                                    borderRadius: 10,
                                    background: '#fff',
                                    padding: screens.sm ? 20 : 15, // Адаптивный padding
                                    boxShadow: '0 2px 6px rgba(0,0,0,0.05)',
                                }}
                            >
                                <div
                                    style={{
                                        display: 'flex',
                                        justifyContent: 'space-between',
                                        alignItems: 'center',
                                        marginBottom: 10,
                                    }}
                                >
                                    <Text strong style={{ fontSize: screens.sm ? 16 : 14, color: '#213F74' }}>
                                        {t('orders.orderDate')} {order.date}
                                    </Text>
                                    <Text type="secondary" style={{ fontSize: screens.sm ? 14 : 12 }}>
                                        {order.items.length} {t('orders.itemsCount')}
                                    </Text>
                                </div>

                                <div
                                    style={{
                                        borderTop: '1px solid #eee',
                                        paddingTop: 10,
                                        marginBottom: 10,
                                    }}
                                >
                                    {order.items.map((item, i) => (
                                        <div
                                            key={i}
                                            style={{
                                                display: 'flex',
                                                justifyContent: 'space-between',
                                                padding: '6px 0',
                                                fontSize: screens.sm ? 15 : 14, // Адаптивный font-size
                                            }}
                                        >
                                            <span>{item.name}</span>
                                            <span>
                                                {item.quantity} × {item.price} ₽
                                            </span>
                                        </div>
                                    ))}
                                </div>

                                <div
                                    style={{
                                        display: 'flex',
                                        flexDirection: screens.sm ? 'row' : 'column', // На 360px делаем вертикально
                                        justifyContent: 'space-between',
                                        alignItems: screens.sm ? 'center' : 'flex-start',
                                        marginTop: 10,
                                    }}
                                >
                                    <Text type="secondary" style={{ fontSize: screens.sm ? 14 : 13, marginBottom: screens.sm ? 0 : 5 }}>
                                        {order.address}
                                    </Text>
                                    <Text strong style={{ color: '#213F74', fontSize: screens.sm ? 16 : 15 }}>
                                        {t('orders.total')} {order.total} ₽
                                    </Text>
                                </div>
                            </div>
                        ))}
                    </div>
                )}
            </Card>

            {/* --- Модальное окно редактирования --- */}
            <Modal
                title={t('modal.title2')}
                open={isModalVisible}
                onOk={handleOk}
                onCancel={handleCancel}
                okText={t('modal.saveButton')}
                cancelText={t('modal.cancelButton')}
            >
                <Form form={form} layout="vertical" name="edit_profile_form" initialValues={extraData}>
                    <Form.Item
                        name="avatarUrl"
                        label={t('modal.labelAvatar')}
                        tooltip={t('modal.tooltipAvatar')}
                    >
                        <Input prefix={<PictureOutlined />} placeholder={t('modal.placeholderAvatar')} />
                    </Form.Item>
                    <Form.Item
                        name="phone"
                        label={t('profile.labelPhone')}
                        rules={[{ required: true, message: t('modal.requiredPhone') }]}
                    >
                        <Input prefix={<PhoneOutlined />} placeholder={t('modal.placeholderPhone')} />
                    </Form.Item>
                    <Form.Item
                        name="address"
                        label={t('profile.labelAddress')}
                        rules={[{ required: true, message: t('modal.requiredAddress') }]}
                    >
                        <Input.TextArea
                            prefix={<HomeOutlined />}
                            placeholder={t('modal.placeholderAddress')}
                            rows={2}
                        />
                    </Form.Item>
                    <Form.Item
                        name="paymentCard"
                        label={t('modal.labelCardLink')}
                        rules={[
                            { len: 16, message: t('modal.cardLength') },
                            { pattern: /^\d{16}$/, message: t('modal.cardPattern') },
                        ]}
                    >
                        <Input prefix={<CreditCardOutlined />} placeholder={t('modal.placeholderCard')} maxLength={16} />
                    </Form.Item>
                </Form>
            </Modal>
        </div>
    );
};

export default ProfilePage;