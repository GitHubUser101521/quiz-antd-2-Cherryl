"use client"
import React, { useState } from 'react'
import Link from 'next/link'
import { Space, Typography, Button, Divider, Avatar, Card } from 'antd'
import { PhoneOutlined, UserOutlined, DeleteOutlined, LeftOutlined } from '@ant-design/icons'
import styles from "./styles"

const { Title, Paragraph } = Typography

function page() {
    const [ contacts, setContacts ] = useState([
        { name: 'Pipin', phone: '123-456-7890' },
        { name: 'Lionel', phone: '987-654-3210' },
    ])

    function deleteContact(name: string) {
        setContacts(prev => (
            prev.filter(p => (
                p.name !== name
            ))
        ))
    }

    return (
        <div style={styles.container}>
            <Card style={styles.phone} className='relative'>
                <div style={styles.phoneCamera} className='absolute'/>
                
                <div style={{ paddingTop: '20px' }}>
                    <div style={styles.header}>
                        <Link href="/page">
                            <Button 
                                type="primary"
                                ghost 
                                icon={<LeftOutlined />} 
                            />
                        </Link>
                        
                        <Title level={3} style={{ margin: '0' }}>Emergency Contacts</Title>
                    </div>
                
                {
                    contacts.map((contact, index) => (
                        <React.Fragment key={index}>
                            <div style={{ display: 'flex', alignItems: 'center', marginBottom: '10px' }}>
                                <Avatar size={64} icon={<UserOutlined />} style={{ marginRight: '20px' }} />
                                
                                <div>
                                    <Paragraph strong>{contact.name}</Paragraph>
                                    <Paragraph type="secondary">{contact.phone}</Paragraph>
                                </div>
                            </div>

                            <Space size="middle">
                                <Button 
                                    type="primary" 
                                    icon={<PhoneOutlined />} 
                                    onClick={() => alert(`Calling ${contact.name}...`)}
                                >
                                    Call
                                </Button>

                                <Button 
                                    danger 
                                    icon={<DeleteOutlined />} 
                                    onClick={() => deleteContact(contact.name)}
                                >
                                    Delete
                                </Button>
                            </Space>

                            { index < contacts.length - 1 && <Divider className='border border-gray-300'/> }
                        </React.Fragment>
                    ))
                }

                <Divider />
                
                </div>
            </Card>
        </div>
    )
}

export default page