import { useState } from "react";
import { Input } from "antd";
import { EyeInvisibleOutlined, EyeTwoTone } from "@ant-design/icons";

const PasswordInput: React.FC = () => {
  const [visible, setVisible] = useState(false);

  return (
    <Input.Password
      placeholder="Enter your password"
      iconRender={(visible) =>
        visible ? <EyeTwoTone onClick={() => setVisible(false)} /> : <EyeInvisibleOutlined onClick={() => setVisible(true)} />
      }
    />
  );
};

export default PasswordInput;
