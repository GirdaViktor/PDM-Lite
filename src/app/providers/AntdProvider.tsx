import { ConfigProvider } from 'antd';
import ruRU from 'antd/locale/ru_RU';
import * as React from "react";

export const AntdProvider = ({ children }: { children: React.ReactNode }) => (
    <ConfigProvider
        locale={ruRU}
        theme={{
            cssVar: {},
            hashed: false,
            token: {
                colorPrimary: '#1677ff',
                borderRadius: 6,
                fontFamily: "'Inter', -apple-system, sans-serif",
            },
        }}
    >
        {children}
    </ConfigProvider>
);