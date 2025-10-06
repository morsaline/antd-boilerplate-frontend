/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";
import { Form, Input, Button, Typography, Card } from "antd";

const { Title } = Typography;

interface ClinicFormValues {
  clinicName: string;
  clinicEmail: string;
  clinicPhone: string;
  clinicAddress: string;
  userName: string;
  userEmail: string;
  userPhone?: string;
  userAddress: string;
  password: string;
  confirmPassword: string;
}

export default function ClinicForm() {
  const [form] = Form.useForm();

  const onFinish = (values: ClinicFormValues) => {
    console.log("Form values:", values);
    // Handle form submission here
  };

  const onFinishFailed = (errorInfo: any) => {
    console.log("Failed:", errorInfo);
  };

  return (
    <div>
      <div className="max-w-4xl mx-auto">
        <Card className="shadow-lg">
          <Form
            form={form}
            name="clinic-form"
            layout="vertical"
            onFinish={onFinish}
            onFinishFailed={onFinishFailed}
            autoComplete="off"
            size="large"
          >
            {/* Clinic Information Section */}
            <div className="mb-8">
              <Title level={3} className="text-center mb-6">
                <span className="text-red-500">Clinic</span>{" "}
                <span className="text-gray-800">Information</span>
              </Title>

              <Form.Item
                label="Clinic Name"
                name="clinicName"
                rules={[
                  { required: true, message: "Please enter clinic name!" },
                ]}
              >
                <Input placeholder="Enter your clinic name" />
              </Form.Item>

              <Form.Item
                label="Email"
                name="clinicEmail"
                rules={[
                  { required: true, message: "Please enter email!" },
                  { type: "email", message: "Please enter a valid email!" },
                ]}
              >
                <Input placeholder="Enter your email" />
              </Form.Item>

              <Form.Item
                label="Phone number"
                name="clinicPhone"
                rules={[
                  { required: true, message: "Please enter phone number!" },
                ]}
              >
                <Input placeholder="+0" />
              </Form.Item>

              <Form.Item
                label="Clinic Address"
                name="clinicAddress"
                rules={[
                  { required: true, message: "Please enter clinic address!" },
                ]}
              >
                <Input placeholder="Enter your clinic address" />
              </Form.Item>
            </div>

            {/* User Information Section */}
            <div className="mb-8">
              <Title level={4} className="mb-6 text-gray-800">
                User Information
              </Title>

              <Form.Item
                label="User Name"
                name="userName"
                rules={[{ required: true, message: "Please enter user name!" }]}
              >
                <Input placeholder="Enter your name" />
              </Form.Item>

              <Form.Item
                label="User Email"
                name="userEmail"
                rules={[
                  { required: true, message: "Please enter user email!" },
                  { type: "email", message: "Please enter a valid email!" },
                ]}
              >
                <Input placeholder="Enter your email" />
              </Form.Item>

              <Form.Item label="User Phone number" name="userPhone">
                <Input placeholder="+0" />
              </Form.Item>

              <Form.Item
                label="User Address"
                name="userAddress"
                rules={[
                  { required: true, message: "Please enter user address!" },
                ]}
              >
                <Input placeholder="Enter your address" />
              </Form.Item>

              <Form.Item
                label="Password"
                name="password"
                rules={[
                  { required: true, message: "Please enter password!" },
                  {
                    min: 6,
                    message: "Password must be at least 6 characters!",
                  },
                ]}
              >
                <Input.Password placeholder="Enter your password" />
              </Form.Item>

              <Form.Item
                label="Confirm Password"
                name="confirmPassword"
                dependencies={["password"]}
                rules={[
                  { required: true, message: "Please confirm your password!" },
                  ({ getFieldValue }) => ({
                    validator(_, value) {
                      if (!value || getFieldValue("password") === value) {
                        return Promise.resolve();
                      }
                      return Promise.reject(
                        new Error("Passwords do not match!")
                      );
                    },
                  }),
                ]}
              >
                <Input.Password placeholder="Confirm your password" />
              </Form.Item>
            </div>

            {/* Submit Button */}
            <Form.Item className="text-center">
              <Button
                type="primary"
                htmlType="submit"
                className="w-full h-12 text-lg font-medium bg-cyan-500 hover:bg-cyan-600 border-cyan-500 hover:border-cyan-600"
              >
                Pay Now
              </Button>
            </Form.Item>
          </Form>
        </Card>
      </div>
    </div>
  );
}
