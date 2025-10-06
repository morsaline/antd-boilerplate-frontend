/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";

import { LockOutlined, UserOutlined } from "@ant-design/icons";
import { Button, Checkbox, Form, Input } from "antd";
import Link from "next/link";

export default function SignInPage() {
  const [form] = Form.useForm();

  const onFinish = (values: any) => {
    console.log("Received values of form: ", values);
  };

  return (
    <div className="w-full max-w-lg mx-auto ">
      <div>
        <div>
          <h3 className="text-3xl md:text-4xl font-semibold ">
            Sign in to your account
          </h3>
          <h5 className="text-lg font-semibold mt-5 text-title/80">
            Enter your credential to login your account
          </h5>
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

          <Form.Item
            label="Password"
            name="password"
            rules={[
              {
                required: true,
                message: "Please input your password!",
              },
            ]}
          >
            <Input.Password
              prefix={<LockOutlined className="text-gray-400" />}
              placeholder="••••••••••••••••"
              className="h-12"
            />
          </Form.Item>

          <div className="flex items-center justify-between mb-6">
            <Form.Item name="remember" valuePropName="checked" noStyle>
              <Checkbox>Remember me</Checkbox>
            </Form.Item>
            <Link href="#" className="text-primary hover:text-tomato">
              Forgot your password?
            </Link>
          </div>

          <Form.Item>
            <Button
              type="primary"
              htmlType="submit"
              className="w-full h-12 bg-cyan-500 hover:bg-cyan-600 border-cyan-500 hover:border-cyan-600"
              size="large"
            >
              Sign in
            </Button>
          </Form.Item>

          <div className="text-center">
            <p>
              Don&apos;t have an account?{" "}
              <Link href="/signup" className="text-tomato">
                Sign up
              </Link>
            </p>
          </div>
        </Form>
      </div>
    </div>
  );
}
