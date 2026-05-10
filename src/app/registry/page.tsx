"use client";

import { useState } from "react";
import {
  Form,
  Input,
  Select,
  DatePicker,
  Button,
  Row,
  Col,
  Modal,
  App,
} from "antd";
import { LeftOutlined, ExclamationCircleFilled } from "@ant-design/icons";
import type { Dayjs } from "dayjs";
import { useRouter } from "next/navigation";
import { useAuth } from "@/context/auth";

interface RegistryFormValues {
  nombre: string;
  apellido: string;
  sexo: string;
  fechaNacimiento: Dayjs;
  correo: string;
  countryCode: string;
  whatsapp: string;
  contrasena: string;
  repetirContrasena: string;
}

export default function RegistryPage() {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [loading, setLoading] = useState(false);
  const [form] = Form.useForm<RegistryFormValues>();
  const router = useRouter();
  const { message } = App.useApp();
  const { login } = useAuth();

  const showModal = () => {
    form
      .validateFields()
      .then(() => {
        setIsModalOpen(true);
      })
      .catch(() => {
        message.error("Revisá los campos antes de continuar.");
      });
  };

  const countryCode = form.getFieldValue("countryCode") || "+503";
  const phoneNumber = form.getFieldValue("whatsapp") || "";

  const handleCancel = () => {
    setIsModalOpen(false);
  };

  const handleOk = async () => {
    setLoading(true);
    try {
      const values = form.getFieldsValue();

      const registerRes = await fetch("/api/auth/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          email: values.correo,
          password: values.contrasena,
        }),
      });

      const registerData = await registerRes.json().catch(() => null);

      if (!registerRes.ok) {
        message.error(registerData?.message || "Error al registrar. Intentá de nuevo.");
        setIsModalOpen(false);
        return;
      }

      const loginRes = await fetch("/api/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          email: values.correo,
          password: values.contrasena,
        }),
      });

      const loginData = await loginRes.json().catch(() => null);

      if (!loginRes.ok) {
        message.error(loginData?.message || "Registro OK pero error al iniciar sesión.");
        setIsModalOpen(false);
        return;
      }

      message.success("Registro exitoso");
      login();
      setIsModalOpen(false);
      router.push("/dashboard");
    } catch {
      message.error("Error de conexión. Intentá de nuevo.");
      setIsModalOpen(false);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex min-h-screen">
      <div className="flex-1 flex justify-center items-center px-20 py-10 bg-[#F8F9FA]">
        <div className="w-full max-w-[520px]">
          <div className="mb-11">
            <div className="flex items-center gap-2 mb-3">
              <LeftOutlined className="text-[#4E4C4C] text-sm" />
              <h1 className="m-0 text-[#16163D] text-[22px] font-bold">
                Cuéntanos de ti
              </h1>
            </div>
            <p className="m-0 text-[#4E4C4C] text-base">
              Completa la información de registro
            </p>
          </div>

          <Form form={form} layout="vertical" autoComplete="off">
            <Row gutter={24}>
              <Col span={12}>
                <Form.Item
                  label="Nombre"
                  name="nombre"
                  className="mb-6"
                >
                  <Input placeholder="Digita tu nombre" size="large" />
                </Form.Item>
              </Col>
              <Col span={12}>
                <Form.Item
                  label="Apellido"
                  name="apellido"
                  className="mb-6"
                >
                  <Input placeholder="Digita tu apellido" size="large" />
                </Form.Item>
              </Col>
            </Row>

            <Row gutter={24}>
              <Col span={12}>
                <Form.Item
                  label="Sexo"
                  name="sexo"
                  className="mb-6"
                >
                  <Select
                    placeholder="Seleccionar"
                    size="large"
                    options={[
                      { value: "masculino", label: "Masculino" },
                      { value: "femenino", label: "Femenino" },
                      { value: "otro", label: "Otro" },
                    ]}
                  />
                </Form.Item>
              </Col>
              <Col span={12}>
                <Form.Item
                  label="Fecha de nacimiento"
                  name="fechaNacimiento"
                  className="mb-6"
                >
                  <DatePicker
                    placeholder="Seleccionar"
                    size="large"
                    className="w-full"
                  />
                </Form.Item>
              </Col>
            </Row>

            <Row gutter={24}>
              <Col span={12}>
                <Form.Item
                  label="Correo electrónico"
                  name="correo"
                  rules={[
                    { required: true, message: "Ingresá tu correo" },
                    { type: "email", message: "Correo inválido" },
                  ]}
                  className="mb-6"
                >
                  <Input placeholder="Digitar correo" size="large" />
                </Form.Item>
              </Col>
              <Col span={12}>
                <Row gutter={9}>
                  <Col span={9}>
                    <Form.Item
                      label="Código"
                      name="countryCode"
                      initialValue="+503"
                      className="mb-6"
                    >
                      <Select
                        size="large"
                        className="w-full"
                        options={[
                          { value: "+503", label: "+503" },
                          { value: "+505", label: "+505" },
                          { value: "+502", label: "+502" },
                          { value: "+506", label: "+506" },
                          { value: "+507", label: "+507" },
                          { value: "+1", label: "+1" },
                        ]}
                      />
                    </Form.Item>
                  </Col>
                  <Col span={15}>
                    <Form.Item
                      label="Número telefónico"
                      name="whatsapp"
                      rules={[
                        { required: true, message: "Ingresá tu número de whatsapp" },
                        { pattern: /^\d+$/, message: "Solo números" },
                        { min: 7, message: "Mínimo 7 dígitos" },
                      ]}
                      className="mb-6"
                    >
                      <Input placeholder="7777 7777" size="large" />
                    </Form.Item>
                  </Col>
                </Row>
              </Col>
            </Row>

            <Row gutter={24}>
              <Col span={12}>
                <Form.Item
                  label="Contraseña"
                  name="contrasena"
                  rules={[
                    { required: true, message: "Ingresá tu contraseña" },
                    { min: 8, message: "La contraseña debe tener al menos 8 caracteres" },
                  ]}
                  className="mb-6"
                >
                  <Input.Password
                    placeholder="Digitar contraseña"
                    size="large"
                  />
                </Form.Item>
              </Col>
              <Col span={12}>
                <Form.Item
                  label="Repetir contraseña"
                  name="repetirContrasena"
                  rules={[
                    { required: true, message: "Repetí tu contraseña" },
                    ({ getFieldValue }) => ({
                      validator(_, value) {
                        if (!value || getFieldValue("contrasena") === value) {
                          return Promise.resolve();
                        }
                        return Promise.reject(new Error("Las contraseñas no coinciden"));
                      },
                    }),
                  ]}
                  className="mb-6"
                >
                  <Input.Password
                    placeholder="Digitar contraseña"
                    size="large"
                  />
                </Form.Item>
              </Col>
            </Row>

            <Button
              type="primary"
              size="large"
              onClick={showModal}
              loading={loading}
              className="w-full h-[47px] text-base font-semibold mt-2"
            >
              Siguiente
            </Button>
          </Form>

          <p
            className="m-0 mt-6 text-[#4E4C4C] text-base font-bold text-center cursor-pointer"
            onClick={() => router.push("/login")}
          >
            ¿Ya tenés una cuenta? Iniciá sesión
          </p>
        </div>
      </div>

      <div className="flex-1 bg-[#EDEDED]" />

      <Modal
        title="Confirmar número de teléfono"
        open={isModalOpen}
        onOk={handleOk}
        onCancel={handleCancel}
        centered
        confirmLoading={loading}
        footer={[
          <Button key="cancel" onClick={handleCancel} size="large" disabled={loading}>
            Cancelar
          </Button>,
          <Button
            key="ok"
            type="primary"
            onClick={handleOk}
            size="large"
            loading={loading}
          >
            Aceptar
          </Button>,
        ]}
      >
        <div className="text-center py-6">
          <ExclamationCircleFilled
            className="text-5xl text-[#FFB745] mb-4"
          />
          <p className="m-0 text-sm font-bold text-[#4E4C4C]">
            {phoneNumber
              ? `Está seguro de que desea continuar con el número ${countryCode} ${phoneNumber}?`
              : "Está seguro de que desea continuar?"}
          </p>
        </div>
      </Modal>
    </div>
  );
}
