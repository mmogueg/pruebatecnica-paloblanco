import React from "react";
import {
  Modal,
  ModalContent,
  ModalHeader,
  ModalBody,
  ModalFooter,
  Button,
  Input,
  Select,
  SelectItem,
  Textarea,
  Divider
} from "@nextui-org/react";
import { 
  IconCash, 
  IconUser, 
  IconMail, 
  IconCalendar, 
  IconDeviceFloppy, 
  IconX,    
  IconInfoCircle,
  IconId
} from "@tabler/icons-react";

export function InversorModal({ 
  isOpen, 
  onClose, 
  form, 
  setForm, 
  onSubmit, 
  isEditing 
}) {

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      size="4xl"
      scrollBehavior="inside"
      classNames={{
        body: "py-6",
      }}
    >
      <ModalContent>
        {(onClose) => (
          <>
            <ModalHeader className="flex items-center gap-3">
              <IconCash className="text-primary" size={24} />
              <div>
                <h3 className="text-xl font-semibold">
                  {isEditing ? 'Editar Inversionista' : 'Nuevo Inversionista'}
                </h3>
                <p className="text-sm text-foreground/60">
                  {isEditing 
                    ? 'Modifica los parámetros de la inversión actual' 
                    : 'Registra una nueva entrada de capital al sistema'}
                </p>
              </div>
            </ModalHeader>

            <ModalBody>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                
                {/* SECCIÓN: Datos Personales */}
                <div className="space-y-4">
                  <div className="flex items-center gap-2 mb-4">
                    <IconUser size={20} className="text-primary" />
                    <h4 className="text-lg font-semibold">Datos del Inversionista</h4>
                  </div>

                  <Input
                    label="Nombre Completo"
                    placeholder="Ej. Juan Pérez"
                    value={form.nombre}
                    onChange={(e) => setForm({ ...form, nombre: e.target.value })}
                    variant="bordered"
                    isRequired
                  />

                  <Input
                    label="Apellido"
                    placeholder="Ej. Maldonado"
                    value={form.apellido}
                    onChange={(e) => setForm({ ...form, apellido: e.target.value })}
                    variant="bordered"
                    isRequired
                  />
                </div>

                {/* SECCIÓN: Detalles de la Inversión */}
                <div className="space-y-4">
                  <div className="flex items-center gap-2 mb-4">
                    <IconCash size={20} className="text-primary" />
                    <h4 className="text-lg font-semibold">Detalles Financieros</h4>
                  </div>

                  <Input
                    type="number"
                    label="Monto de Inversión"
                    placeholder="0.00"
                    startContent={
                      <div className="pointer-events-none flex items-center">
                        <span className="text-default-400 text-small">$</span>
                      </div>
                    }
                    value={form.inversion}
                    onChange={(e) => setForm({ ...form, inversion: e.target.value })}
                    variant="bordered"
                    isRequired
                  />

                  {/* <Select
                    label="Tipo de Inversión"
                    placeholder="Seleccione tipo"
                    selectedKeys={form.tipo ? [form.tipo] : []}
                    onSelectionChange={(keys) => setForm({ ...form, tipo: Array.from(keys)[0] })}
                    variant="bordered"
                  >
                    {tiposInversion.map((tipo) => (
                      <SelectItem key={tipo} value={tipo}>
                        {tipo}
                      </SelectItem>
                    ))}
                  </Select>

                  <Input
                    type="date"
                    label="Fecha de Registro"
                    value={form.fecha}
                    onChange={(e) => setForm({ ...form, fecha: e.target.value })}
                    variant="bordered"
                  /> */}
                </div>
              </div>

              <Divider className="my-6" />

              {/* Área de Notas */}
              <Textarea
                label="Observaciones o Notas"
                placeholder="Detalles adicionales sobre el origen de los fondos o acuerdos específicos..."
                value={form.notas}
                onChange={(e) => setForm({ ...form, notas: e.target.value })}
                variant="bordered"
                minRows={3}
              />

              {/* Cuadro informativo */}
              <div className="mt-6 bg-primary-50 border border-primary-200 rounded-lg p-4">
                <div className="flex items-start gap-2">
                  <IconCash size={16} className="text-primary-600 mt-0.5" />
                  <div className="text-sm text-primary-800">
                    <p className="font-medium mb-1">Recordatorio de cumplimiento:</p>
                    <ul className="text-xs space-y-1">
                      <li>• Verifique que el monto coincida con el comprobante bancario.</li>
                      <li>• Los cambios en el monto generarán un nuevo registro en el historial.</li>
                    </ul>
                  </div>
                </div>
              </div>
            </ModalBody>

            <ModalFooter>
              <Button
                color="danger"
                variant="light"
                startContent={<IconX size={18} />}
                onPress={onClose}
              >
                Cancelar
              </Button>
              <Button
                color="primary"
                onPress={()=>{isEditing ? onSubmit('upda') : onSubmit('add')}}
                startContent={<IconDeviceFloppy size={18} />}
              >
                {isEditing ? 'Guardar Cambios' : 'Registrar Inversión'}
              </Button>
            </ModalFooter>
          </>
        )}
      </ModalContent>
    </Modal>
  );
}

export function ViewInversionistaModal({ isOpen, onClose, data }) {
  if (!data) return null;  
  
  const formatter = new Intl.NumberFormat('es-GT', {
    style: 'currency',
    currency: 'GTQ',
  });

  return (
    <Modal 
      isOpen={isOpen} 
      onClose={onClose} 
      size="2xl" 
      backdrop="blur"
      classNames={{
        header: "border-b-[1px] border-default-100",
        footer: "border-t-[1px] border-default-100",
      }}
    >
      <ModalContent>
        {(onClose) => (
          <>
            <ModalHeader className="flex flex-col gap-1">
              <div className="flex items-center gap-2">
                <IconInfoCircle className="text-primary" size={24} />
                <span className="text-xl">Detalles del Inversionista</span>
              </div>
              <p className="text-tiny text-default-500 font-normal">
                ID de Registro: {data?.id_Inver || 'N/A'}
              </p>
            </ModalHeader>
            
            <ModalBody className="py-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                
                {/* Columna 1: Perfil */}
                <div className="space-y-6">
                  <div>
                    <label className="flex items-center gap-2 text-primary font-semibold mb-2">
                      <IconUser size={18} /> Información Personal
                    </label>
                    <div className="pl-7">
                      <p className="text-small text-default-500">Nombre Completo</p>
                      <p className="text-medium font-medium">{data?.nombre} {data?.apellido}</p>
                    </div>
                  </div>
                </div>

                {/* Columna 2: Inversión */}
                <div className="space-y-6">
                  <div>
                    <label className="flex items-center gap-2 text-success font-semibold mb-2">
                      <IconCash size={18} /> Datos Financieros
                    </label>
                    <div className="pl-7 bg-success-50 p-3 rounded-xl border border-success-100">
                      <p className="text-small text-success-600">Total Invertido</p>
                      <p className="text-2xl font-bold text-success-700">
                        {formatter.format(data?.inversion)}
                      </p>
                    </div>
                  </div>
                </div>

              </div>

              <Divider className="my-4" />

              {/* Sección de Observaciones */}
              <div>
                <label className="text-small font-semibold text-default-600 mb-1 block">
                  Observaciones adicionales:
                </label>
                <p className="text-small text-default-500 italic bg-default-50 p-3 rounded-lg border border-default-200">
                  {data?.notas || "El inversionista no posee observaciones registradas en el sistema."}
                </p>
              </div>
            </ModalBody>

            <ModalFooter>
              <Button color="primary" variant="flat" onPress={onClose}>
                Cerrar Vista
              </Button>
            </ModalFooter>
          </>
        )}
      </ModalContent>
    </Modal>
  );
}