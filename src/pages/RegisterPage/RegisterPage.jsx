import React, { useContext } from 'react';
import { Form, Input, Button, Card, Typography } from 'antd';
import { UserOutlined, LockOutlined, MailOutlined } from '@ant-design/icons';
import { AuthContext } from '../../context/AuthContext';
import { useNavigate, Link } from 'react-router-dom';
import { useTranslation } from "react-i18next"; // 👈 Добавили i18n

const { Title } = Typography;

const RegisterPage = () => {
    const { t } = useTranslation('translation'); // 👈 Инициализация i18n
    const { register, isAuthenticated } = useContext(AuthContext);
    const navigate = useNavigate();

    if (isAuthenticated) {
        navigate('/profile');
        return null;
    }

    const onFinish = async (values) => {
        // Успешная регистрация включает автоматический вход (см. AuthContext)
        const success = await register(values.email, values.password, values.name);
        if (success) {
            navigate('/profile');
        }
    };

    return (
        <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', minHeight: '80vh', background: '#f0f2f5' }}>
            <Card style={{ width: 400, boxShadow: '0 4px 12px rgba(0, 0, 0, 0.1)' }}>
                <div style={{ textAlign: 'center', marginBottom: 24 }}>
                    <Title level={3}>{t('register.title', 'Регистрация')}</Title>
                    <p style={{ color: '#8c8c8c' }}>{t('register.subtitle')}</p>
                </div>
                <Form
                    name="register_form"
                    onFinish={onFinish}
                    layout="vertical"
                >
                    <Form.Item
                        name="name"
                        rules={[{ required: true, message: t('register.requiredName') }]}
                    >
                        <Input prefix={<UserOutlined />} placeholder={t('register.namePlaceholder')} />
                    </Form.Item>

                    <Form.Item
                        name="email"
                        rules={[
                            { required: true, message: t('register.requiredEmail') },
                            { type: 'email', message: t('register.invalidEmail') }
                        ]}
                    >
                        <Input prefix={<MailOutlined />} placeholder={t('register.emailPlaceholder')} />
                    </Form.Item>

                    <Form.Item
                        name="password"
                        rules={[{ required: true, message: t('register.requiredPassword') }]}
                        hasFeedback
                    >
                        <Input.Password prefix={<LockOutlined />} placeholder={t('register.passwordPlaceholder')} />
                    </Form.Item>

                    <Form.Item
                        name="confirm"
                        dependencies={['password']}
                        hasFeedback
                        rules={[
                            { required: true, message: t('register.requiredConfirm') },
                            ({ getFieldValue }) => ({
                                validator(_, value) {
                                    if (!value || getFieldValue('password') === value) {
                                        return Promise.resolve();
                                    }
                                    return Promise.reject(new Error(t('register.mismatch')));
                                },
                            }),
                        ]}
                    >
                        <Input.Password prefix={<LockOutlined />} placeholder={t('register.confirmPlaceholder')} />
                    </Form.Item>

                    <Form.Item>
                        <Button type="primary" htmlType="submit" style={{ width: '100%' }}>
                            {t('register.button')}
                        </Button>
                    </Form.Item>

                    <div style={{ textAlign: 'center' }}>
                        {t('register.hasAccount')} <Link to="/login">{t('register.loginLink')}</Link>
                    </div>
                </Form>
            </Card>
        </div>
    );
};

export default RegisterPage;