/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";

import { UserOutlined } from "@ant-design/icons";
import { Button, Checkbox, Form, Input } from "antd";

export default function ForgotPasswordForm() {
  const [form] = Form.useForm();

  const onFinish = (values: any) => {
    console.log("Received values of form: ", values);
  };

  return (
    <div className="w-full max-w-lg mx-auto ">
      <div>
        <div>
          <h3 className="text-3xl md:text-4xl font-bold ">Forgot Passowrd</h3>
        </div>

        <Form
          form={form}
          name="signin"
          onFinish={onFinish}
          layout="vertical"
          size="large"
          className="mt-8"
        >
          <Form.Item
            label="Email"
            name="email"
            rules={[
              {
                required: true,
                message: "Please input your email!",
              },
              {
                type: "email",
                message: "Please enter a valid email!",
              },
            ]}
          >
            <Input
              prefix={<UserOutlined className="text-gray-400" />}
              placeholder="todirascudarius@gmail.com"
              className="h-12"
            />
          </Form.Item>

          <div className="flex items-center justify-between mb-6">
            <Form.Item name="remember" valuePropName="checked" noStyle>
              <Checkbox>Remember me</Checkbox>
            </Form.Item>
          </div>

          <Form.Item>
            <Button
              type="primary"
              htmlType="submit"
              className="w-full h-12 bg-cyan-500 hover:bg-cyan-600 border-cyan-500 hover:border-cyan-600"
              size="large"
            >
              Send Email
            </Button>
          </Form.Item>
        </Form>
      </div>
    </div>
  );
}
