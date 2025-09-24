import * as React from 'react';
import {
    Html,
    Head,
    Body,
    Container,
    Section,
    Text,
    Button,
    Hr,
    Tailwind,
} from '@react-email/components';

interface ForgotPasswordEmailProps {
    userName?: string;
    resetUrl?: string;
    userEmail?: string;

}

const ForgotPasswordEmail = (props: ForgotPasswordEmailProps) => {
    const { userName , resetUrl, userEmail,  } = props;

    return (
        <Html lang="en" dir="ltr">
            <Tailwind>
                <Head />
                <Body className="bg-gray-100 font-sans py-[40px]">
                    <Container className="bg-white rounded-[8px] shadow-lg max-w-[600px] mx-auto p-[40px]">
                        {/* Header */}
                        <Section className="text-center mb-[32px]">
                            <Text className="text-[32px] font-bold text-gray-900 m-0">
                                Reset Your Password
                            </Text>
                        </Section>

                        {/* Main Content */}
                        <Section className="mb-[32px]">
                            <Text className="text-[16px] text-gray-700 leading-[24px] mb-[16px]">
                                Hello, {userName || 'User'}!
                            </Text>
                            <Text className="text-[16px] text-gray-700 leading-[24px] mb-[16px]">
                                We received a request to reset the password for your account associated with this email address. <strong>{userEmail}</strong>
                            </Text>
                            <Text className="text-[16px] text-gray-700 leading-[24px] mb-[24px]">
                                Click the button below to create a new password:
                            </Text>
                        </Section>

                        {/* Reset Button */}
                        <Section className="text-center mb-[32px]">
                            <Button
                                href={resetUrl}
                                className="bg-blue-600 text-white px-[32px] py-[16px] rounded-[8px] text-[16px] font-semibold no-underline box-border inline-block"
                            >
                                Reset Password
                            </Button>
                        </Section>

                        {/* Security Information */}
                        <Section className="mb-[32px]">
                            <Text className="text-[14px] text-gray-600 leading-[20px] mb-[16px]">
                                <strong>Important security information:</strong>
                            </Text>
                            <Text className="text-[14px] text-gray-600 leading-[20px] mb-[8px]">
                                • This link will expire in 24 hours for your security
                            </Text>
                            <Text className="text-[14px] text-gray-600 leading-[20px] mb-[8px]">
                                • If you didnt request this reset, please ignore this email
                            </Text>
                            <Text className="text-[14px] text-gray-600 leading-[20px] mb-[16px]">
                                • Your password will remain unchanged until you create a new one
                            </Text>
                        </Section>

                        {/* Alternative Link */}
                        <Section className="mb-[32px] p-[16px] bg-gray-50 rounded-[8px]">
                            <Text className="text-[14px] text-gray-600 leading-[20px] mb-[8px]">
                                If the button doesnt work, copy and paste this link into your browser:
                            </Text>
                            <Text className="text-[14px] text-blue-600 break-all">
                                {resetUrl}
                            </Text>
                        </Section>

                        <Hr className="border-gray-200 my-[32px]" />

                        {/* Footer */}
                        <Section className="text-center">
                            <Text className="text-[12px] text-gray-500 leading-[16px] m-0 mb-[8px]">
                                Need help? Contact our support team at support@company.com
                            </Text>
                            <Text className="text-[12px] text-gray-500 leading-[16px] m-0 mb-[8px]">
                                Company Name, 123 Business Street, City, State 12345
                            </Text>
                            <Text className="text-[12px] text-gray-500 leading-[16px] m-0">
                                © {new Date().getFullYear()} Company Name. All rights reserved.
                            </Text>
                        </Section>
                    </Container>
                </Body>
            </Tailwind>
        </Html>
    );
};



export default ForgotPasswordEmail;