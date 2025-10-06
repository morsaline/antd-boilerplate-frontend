/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";

import { Form, Input, Select } from "antd";
import { ChevronDown } from "lucide-react";
import AppButton from "../MyButton/AppButton";

const { TextArea } = Input;

export function ContactForm() {
  const [form] = Form.useForm();

  const onFinish = (values: any) => {
    console.log("Form submitted:", values);
  };

  return (
    <Form
      form={form}
      layout="vertical"
      onFinish={onFinish}
      className="space-y-6 w-full max-w-lg"
    >
      {/* Full Name */}
      <Form.Item
        label="Full Name"
        name="fullName"
        rules={[{ required: true, message: "Full name is required" }]}
      >
        <Input
          placeholder="Enter your name"
          className="h-14 bg-gray-50 border-gray-200 text-base placeholder:text-gray-400 rounded-lg"
        />
      </Form.Item>

      {/* Email */}
      <Form.Item
        label="Email"
        name="email"
        rules={[
          { required: true, message: "Email is required" },
          { type: "email", message: "Please enter a valid email address" },
        ]}
      >
        <Input
          placeholder="Enter your email"
          className="h-14 bg-gray-50 border-gray-200 text-base placeholder:text-gray-400 rounded-lg"
        />
      </Form.Item>

      {/* Subjects */}
      <Form.Item
        label="Subjects"
        name="subjects"
        rules={[{ required: true, message: "Subject is required" }]}
      >
        <Input
          placeholder="Subject"
          className="h-14 bg-gray-50 border-gray-200 text-base placeholder:text-gray-400 rounded-lg"
        />
      </Form.Item>

      {/* Role */}
      <Form.Item
        label="What's your role?"
        name="role"
        rules={[{ required: true, message: "Please select your role" }]}
      >
        <Select
          placeholder="Select role"
          suffixIcon={<ChevronDown className="h-5 w-5 text-gray-400" />}
          className="h-14 w-full text-base rounded-lg"
          popupClassName="rounded-lg"
        >
          <Select.Option value="developer">Developer</Select.Option>
          <Select.Option value="designer">Designer</Select.Option>
          <Select.Option value="manager">Manager</Select.Option>
          <Select.Option value="student">Student</Select.Option>
          <Select.Option value="other">Other</Select.Option>
        </Select>
      </Form.Item>

      {/* Message */}
      <Form.Item
        label="Message"
        name="message"
        rules={[{ required: true, message: "Message is required" }]}
      >
        <TextArea
          placeholder="Write about your message"
          className="min-h-32 bg-gray-50 border-gray-200 text-base placeholder:text-gray-400 rounded-lg resize-none"
        />
      </Form.Item>

      {/* Submit Button */}
      <Form.Item>
        <AppButton
          type="primary"
          htmlType="submit"
          className="w-full h-14 bg-cyan-500 hover:bg-cyan-600 text-white text-lg font-medium rounded-lg"
        >
          Send Now
        </AppButton>
      </Form.Item>
    </Form>
  );
}
