import React, { useContext } from 'react';
import { Form, Input, Button, Card, Typography } from 'antd';
import { UserOutlined, LockOutlined } from '@ant-design/icons';
import { AuthContext } from '../../context/AuthContext';
import { useNavigate, Link } from 'react-router-dom';
import { useTranslation } from "react-i18next"; // 👈 Добавили i18n

const { Title } = Typography;

const LoginPage = () => {
    const { t } = useTranslation('translation'); // 👈 Инициализация i18n
    const { login, isAuthenticated } = useContext(AuthContext);
    const navigate = useNavigate();

    if (isAuthenticated) {
        navigate('/profile');
        return null;
    }

    const onFinish = async (values) => {
        const success = await login(values.email, values.password);
        if (success) {
            navigate('/profile');
        }
    };

    return (
        <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', minHeight: '80vh', background: '#f0f2f5' }}>
            <Card style={{ width: 400, boxShadow: '0 4px 12px rgba(0, 0, 0, 0.1)' }}>
                <div style={{ textAlign: 'center', marginBottom: 24 }}>
                    {/* 👈 Используем ключ локализации для заголовка */}
                    <Title level={3}>{t('login.title')}</Title>
                    {/* 👈 Используем ключ локализации для подзаголовка */}
                    <p style={{ color: '#8c8c8c' }}>{t('login.subtitle')}</p>
                </div>
                <Form
                    name="login_form"
                    initialValues={{ remember: true }}
                    onFinish={onFinish}
                    layout="vertical"
                >
                    <Form.Item
                        name="email"
                        rules={[
                            // 👈 Используем ключи локализации для валидации
                            { required: true, message: t('login.requiredEmail') },
                            { type: 'email', message: t('login.invalidEmail') }
                        ]}
                    >
                        {/* 👈 Используем ключ локализации для плейсхолдера */}
                        <Input 
                            prefix={<UserOutlined />} 
                            placeholder={t('login.emailPlaceholder', 'Email')} 
                        />
                    </Form.Item>

                    <Form.Item
                        name="password"
                        // 👈 Используем ключ локализации для валидации
                        rules={[{ required: true, message: t('login.requiredPassword') }]}
                    >
                        {/* 👈 Используем ключ локализации для плейсхолдера */}
                        <Input.Password 
                            prefix={<LockOutlined />} 
                            placeholder={t('login.passwordPlaceholder')} 
                        />
                    </Form.Item>

                    <Form.Item>
                        <Button type="primary" htmlType="submit" style={{ width: '100%' }}>
                            {/* 👈 Используем ключ локализации для кнопки */}
                            {t('login.button')}
                        </Button>
                    </Form.Item>

                    <div style={{ textAlign: 'center' }}>
                        {/* 👈 Используем ключи локализации для текста ссылки */}
                        {t('login.noAccount')} <Link to="/register">{t('login.registerLink')}</Link>
                    </div>
                </Form>
            </Card>
        </div>
    );
};

export default LoginPage;