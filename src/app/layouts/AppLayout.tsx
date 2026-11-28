import { Layout, Menu } from 'antd';
import { Outlet, useNavigate, useLocation } from 'react-router-dom';
import { AppstoreOutlined, FileTextOutlined } from '@ant-design/icons';

const { Header, Sider, Content } = Layout;

export const AppLayout = () => {
    const navigate = useNavigate();
    const { pathname } = useLocation();

    return (
        <Layout style={{ minHeight: '100vh' }}>
            <Header style={{ display: 'flex', alignItems: 'center', padding: '0 24px' }}>
                <div style={{ color: '#fff', fontSize: 18, fontWeight: 600 }}>PDM Lite</div>
            </Header>
            <Layout>
                <Sider width={240} theme="light">
                    <Menu
                        mode="inline"
                        selectedKeys={[pathname.startsWith('/assemblies') ? '/assemblies' : pathname]}
                        onClick={({ key }) => navigate(key)}
                        items={[
                            { key: '/assemblies', icon: <AppstoreOutlined />, label: 'Сборочные единицы' },
                            { key: '/documents', icon: <FileTextOutlined />, label: 'Документы' },
                        ]}
                    />
                </Sider>
                <Content style={{ padding: 24, background: '#f5f5f5' }}>
                    <Outlet />
                </Content>
            </Layout>
        </Layout>
    );
};