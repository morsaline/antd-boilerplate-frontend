"use client";

import { Form, Input, Button, Rate, message } from "antd";
import { useState } from "react";

const { TextArea } = Input;

interface ReviewFormData {
  rating: number;
  title: string;
  comment: string;
}

export default function BookingReviewForm() {
  const [form] = Form.useForm();
  const [loading, setLoading] = useState(false);

  const onFinish = async (values: ReviewFormData) => {
    setLoading(true);
    try {
      // Simulate API call
      await new Promise((resolve) => setTimeout(resolve, 1000));
      console.log("Review submitted:", values);
      message.success("Review submitted successfully!");
      form.resetFields();
    } catch (error) {
      console.log(error);
      message.error("Failed to submit review. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="p-8 w-full lg:min-w-[600px]">
      <div className="bg-white rounded-3xl p-5 border px-8 pt-10 shadow-sm">
        <div className="mb-8">
          <h1 className="text-2xl font-bold text-gray-800 mb-3">
            Leave a Review About Our Service
          </h1>
          <p className="text-gray-600 text-lg">
            Your email address will not be published
            <span className="text-red-500 ml-1">*</span>
          </p>
        </div>

        <Form
          form={form}
          layout="vertical"
          onFinish={onFinish}
          className="space-y-6"
          requiredMark={false}
        >
          <Form.Item
            name="rating"
            label={
              <span className="text-gray-700 text-lg font-medium">
                Your rating<span className="text-red-500 ml-1">*</span>:
              </span>
            }
            rules={[{ required: true, message: "Please provide a rating" }]}
          >
            <Rate className="text-2xl" style={{ fontSize: "32px" }} />
          </Form.Item>

          <Form.Item
            name="title"
            rules={[{ required: true, message: "Please enter a title" }]}
          >
            <Input placeholder="Title" className=" text-lg" />
          </Form.Item>

          <Form.Item
            name="comment"
            rules={[{ required: true, message: "Please write your comment" }]}
          >
            <TextArea
              placeholder="Write your comment"
              rows={3}
              className="text-lg rounded-xl  border-gray-200 row-auto !resize-y "
            />
          </Form.Item>

          <div className="flex justify-center pt-6">
            <Form.Item className="mb-0">
              <Button
                type="primary"
                htmlType="submit"
                loading={loading}
                className="text-lg px-10 p-6"
              >
                Submit
              </Button>
            </Form.Item>
          </div>
        </Form>
      </div>
    </div>
  );
}
