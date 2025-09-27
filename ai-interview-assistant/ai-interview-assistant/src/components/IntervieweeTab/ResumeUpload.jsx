import React, { useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { Card, Upload, Button, Form, Input, message, Space, Spin } from 'antd'
import { UploadOutlined, FileTextOutlined, CheckOutlined } from '@ant-design/icons'
import { setCandidateInfo, setResumeFile } from '../../store/slices/interviewSlice'
import { resumeParser, validateResumeFile } from '../../services/resumeParser'
import { validateEmail, validatePhone } from '../../utils/helpers'

const { Dragger } = Upload
const { TextArea } = Input

const ResumeUpload = () => {
  const dispatch = useDispatch()
  const { candidateInfo } = useSelector((state) => state.interview)

  const [form] = Form.useForm()
  const [uploading, setUploading] = useState(false)
  const [uploadedFile, setUploadedFile] = useState(null)

  const handleFileUpload = async (file) => {
    // Validate file
    const validation = validateResumeFile(file)
    if (!validation.isValid) {
      message.error(validation.error)
      return false
    }

    setUploading(true)
    try {
      // Parse resume
      const parsedData = await resumeParser.parseFile(file)

      // Update form with extracted data
      form.setFieldsValue({
        name: parsedData.fields.name || '',
        email: parsedData.fields.email || '',
        phone: parsedData.fields.phone || ''
      })

      // Update Redux store
      dispatch(setCandidateInfo(parsedData.fields))
      dispatch(setResumeFile({
        name: file.name,
        size: file.size,
        type: file.type,
        text: parsedData.text
      }))

      setUploadedFile(file)
      message.success('Resume uploaded and parsed successfully!')
    } catch (error) {
      message.error('Failed to parse resume. Please check the file and try again.')
      console.error('Resume parsing error:', error)
    } finally {
      setUploading(false)
    }

    return false // Prevent default upload behavior
  }

  const handleFormSubmit = (values) => {
    // Validate form data
    if (!validateEmail(values.email)) {
      message.error('Please enter a valid email address')
      return
    }

    if (!validatePhone(values.phone)) {
      message.error('Please enter a valid phone number')
      return
    }

    dispatch(setCandidateInfo(values))
    message.success('Information saved successfully!')
  }

  const handleFormChange = (changedFields, allFields) => {
    const formData = {}
    allFields.forEach(field => {
      formData[field.name[0]] = field.value
    })
    dispatch(setCandidateInfo(formData))
  }

  const uploadProps = {
    name: 'resume',
    multiple: false,
    accept: '.pdf,.docx',
    beforeUpload: handleFileUpload,
    showUploadList: false
  }

  return (
    <Card title="Upload Resume & Provide Information" style={{ marginBottom: '24px' }}>
      <Space direction="vertical" style={{ width: '100%' }} size="large">
        {/* File Upload Section */}
        <div>
          <Dragger {...uploadProps} disabled={uploading}>
            <div style={{ padding: '20px' }}>
              {uploading ? (
                <Spin size="large" />
              ) : uploadedFile ? (
                <>
                  <CheckOutlined style={{ fontSize: '48px', color: '#52c41a' }} />
                  <div style={{ marginTop: '16px' }}>
                    <div style={{ fontSize: '16px', fontWeight: '500' }}>
                      {uploadedFile.name}
                    </div>
                    <div style={{ color: '#666', fontSize: '14px' }}>
                      File uploaded successfully
                    </div>
                  </div>
                </>
              ) : (
                <>
                  <FileTextOutlined style={{ fontSize: '48px', color: '#1890ff' }} />
                  <div style={{ marginTop: '16px' }}>
                    <div style={{ fontSize: '16px', fontWeight: '500' }}>
                      Click or drag resume to upload
                    </div>
                    <div style={{ color: '#666', fontSize: '14px' }}>
                      Supports PDF and DOCX files (max 5MB)
                    </div>
                  </div>
                </>
              )}
            </div>
          </Dragger>

          {!uploadedFile && (
            <div style={{ textAlign: 'center', marginTop: '16px' }}>
              <Button 
                icon={<UploadOutlined />} 
                onClick={() => document.querySelector('.ant-upload input').click()}
                loading={uploading}
              >
                Browse Files
              </Button>
            </div>
          )}
        </div>

        {/* Information Form */}
        <div>
          <h3 style={{ marginBottom: '16px' }}>Personal Information</h3>
          <p style={{ color: '#666', marginBottom: '16px' }}>
            Please verify and complete the information extracted from your resume:
          </p>

          <Form
            form={form}
            layout="vertical"
            onFinish={handleFormSubmit}
            onFieldsChange={handleFormChange}
            initialValues={candidateInfo}
          >
            <Form.Item
              name="name"
              label="Full Name"
              rules={[{ required: true, message: 'Please enter your full name' }]}
            >
              <Input placeholder="Enter your full name" size="large" />
            </Form.Item>

            <Form.Item
              name="email"
              label="Email Address"
              rules={[
                { required: true, message: 'Please enter your email' },
                { type: 'email', message: 'Please enter a valid email' }
              ]}
            >
              <Input placeholder="Enter your email address" size="large" />
            </Form.Item>

            <Form.Item
              name="phone"
              label="Phone Number"
              rules={[{ required: true, message: 'Please enter your phone number' }]}
            >
              <Input placeholder="Enter your phone number" size="large" />
            </Form.Item>

            <div style={{ textAlign: 'center', marginTop: '24px' }}>
              <Button type="primary" htmlType="submit" size="large">
                Save Information
              </Button>
            </div>
          </Form>
        </div>
      </Space>
    </Card>
  )
}

export default ResumeUpload