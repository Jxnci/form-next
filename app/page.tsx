"use client";

import type React from "react";

import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Printer } from "lucide-react";

export default function InformePage() {
  const [openPreview, setOpenPreview] = useState(false);

  const [formData, setFormData] = useState({
    nombres: "",
    apellidos: "",
    dni: "",
    fechaNacimiento: "",
    edad: "",
    tituloInforme: "",
    descripcion: "",
    conclusiones: "",
  });

  // Calcular edad automáticamente cuando cambia la fecha de nacimiento
  useEffect(() => {
    if (formData.fechaNacimiento) {
      const hoy = new Date();
      const nacimiento = new Date(formData.fechaNacimiento);
      let edad = hoy.getFullYear() - nacimiento.getFullYear();
      const mes = hoy.getMonth() - nacimiento.getMonth();

      if (mes < 0 || (mes === 0 && hoy.getDate() < nacimiento.getDate())) {
        edad--;
      }

      setFormData((prev) => ({ ...prev, edad: edad.toString() }));
    } else {
      setFormData((prev) => ({ ...prev, edad: "" }));
    }
  }, [formData.fechaNacimiento]);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const isFormComplete = () => {
    return Object.values(formData).every((value) => value.trim() !== "");
  };

  const currentDate = () => {
    const hoy = new Date();
    return `${hoy.getFullYear()}-${hoy.getMonth()}-${hoy.getDate()}`;
  };

  return (
    <div className="relative bg-muted/30 p-4 md:p-8">
      <div className="max-w-4xl mx-auto space-y-6">
        <div className="text-center mb-8">
          <h1 className="text-3xl md:text-4xl font-bold text-foreground">
            Formulario de Informe
          </h1>
          <p className="text-muted-foreground mt-2">
            Complete todos los campos para generar el informe
          </p>
        </div>

        {/* Sección de Datos Personales */}
        <Card className="print:shadow-none">
          <CardHeader>
            <CardTitle>Datos Personales</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="nombres">Nombres</Label>
                <Input
                  id="nombres"
                  name="nombres"
                  placeholder="Ingrese los nombres"
                  value={formData.nombres}
                  onChange={handleChange}
                  className="print:border-none print:p-0"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="apellidos">Apellidos</Label>
                <Input
                  id="apellidos"
                  name="apellidos"
                  placeholder="Ingrese los apellidos"
                  value={formData.apellidos}
                  onChange={handleChange}
                  className="print:border-none print:p-0"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="space-y-2">
                <Label htmlFor="dni">DNI</Label>
                <Input
                  id="dni"
                  name="dni"
                  placeholder="Número de DNI"
                  value={formData.dni}
                  onChange={handleChange}
                  className="print:border-none print:p-0"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="fechaNacimiento">Fecha de Nacimiento</Label>
                <Input
                  id="fechaNacimiento"
                  name="fechaNacimiento"
                  type="date"
                  value={formData.fechaNacimiento}
                  onChange={handleChange}
                  className="print:border-none print:p-0"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="edad">Edad</Label>
                <Input
                  id="edad"
                  name="edad"
                  placeholder="Se calcula automáticamente"
                  value={formData.edad}
                  readOnly
                  className="bg-muted print:border-none print:p-0 print:bg-transparent"
                />
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Sección de Informe */}
        <Card className="print:hidden">
          <CardHeader>
            <CardTitle>Información del Informe</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="tituloInforme">Título del Informe</Label>
              <Input
                id="tituloInforme"
                name="tituloInforme"
                placeholder="Ingrese el título del informe"
                value={formData.tituloInforme}
                onChange={handleChange}
                className="print:border-none print:p-0"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="descripcion">Descripción</Label>
              <Textarea
                id="descripcion"
                name="descripcion"
                placeholder="Describa el contenido del informe"
                value={formData.descripcion}
                onChange={handleChange}
                rows={6}
                className="resize-none print:border-none print:p-0"
              />
            </div>
          </CardContent>
        </Card>

        {/* Sección de Conclusiones */}
        <Card className="print:shadow-none">
          <CardHeader>
            <CardTitle>Conclusiones</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-2">
              <Label htmlFor="conclusiones">Conclusiones del Informe</Label>
              <Textarea
                id="conclusiones"
                name="conclusiones"
                placeholder="Ingrese las conclusiones del informe"
                value={formData.conclusiones}
                onChange={handleChange}
                rows={6}
                className="resize-none print:border-none print:p-0"
              />
            </div>
          </CardContent>
        </Card>

        {/* Botón de Imprimir */}

        {isFormComplete() && (
          <div className="flex justify-center print:hidden">
            <Button
              onClick={() => setOpenPreview(true)}
              size="lg"
              className="gap-2"
            >
              <Printer className="h-5 w-5" />
              Vista previa / Imprimir
            </Button>
          </div>
        )}
      </div>

      {openPreview && (
        <div className="absolute inset-0  print:overflow-hidden z-50 backdrop-blur-md bg-black/10 flex items-start pt-10 print:pt-0 justify-center print:bg-transparent">
          <div className="bg-white w-full  max-w-4xl rounded-lg shadow-lg p-10 relative print:shadow-none print:rounded-none print:w-full print:h-full print:p-12 print-area">
            {/* Acciones */}
            <div className="absolute top-4 right-4 flex gap-2 print:hidden">
              <Button variant="outline" onClick={() => setOpenPreview(false)}>
                Cerrar
              </Button>
              <Button onClick={() => window.print()}>Imprimir</Button>
            </div>

            {/* Documento */}
            <div className="space-y-8 text-sm leading-relaxed">
              {/* Header */}
              <div className="text-center border-b pb-4">
                <h2 className="text-2xl font-bold uppercase">Informe</h2>
              </div>

              {/* Datos personales */}
              <div className="grid grid-cols-2 gap-3">
                <p>
                  <strong>Nombres:</strong> {formData.nombres}
                </p>
                <p>
                  <strong>Apellidos:</strong> {formData.apellidos}
                </p>
                <p>
                  <strong>DNI:</strong> {formData.dni}
                </p>
                <p>
                  <strong>Edad:</strong> {formData.edad} Años
                </p>
                <p>
                  <strong>Fecha de nacimiento:</strong>{" "}
                  {formData.fechaNacimiento}
                </p>
                <p>
                  <strong>Fecha:</strong> {currentDate()}
                </p>
              </div>

              {/* Título */}
              <div className="text-center mt-8">
                <h3 className="text-xl font-semibold underline">
                  {formData.tituloInforme}
                </h3>
              </div>

              {/* Contenido */}
              <div className="mt-6 whitespace-pre-line text-justify">
                {formData.descripcion}
              </div>

              {/* Conclusión */}
              <div className="mt-10">
                <h4 className="font-semibold mb-2">Conclusión</h4>
                <p className="whitespace-pre-line text-justify">
                  {formData.conclusiones}
                </p>
              </div>

              {/* Firma */}
              <div className="mt-16 text-right">
                <p>__________________________</p>
                <p className="mt-2">Firma</p>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Estilos de impresión */}
      <style jsx global>{`
        @media print {
          body * {
            visibility: hidden;
          }

          .print-area,
          .print-area * {
            visibility: visible;
          }

          .print-area {
            position: absolute;
            inset: 0;
          }

          @page {
            margin: 0cm;
          }
        }
      `}</style>
    </div>
  );
}
