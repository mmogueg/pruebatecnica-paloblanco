import { useEffect, useState } from 'react'
import CustonTable from '../../components/CustonTable'
import { InversorModal, ViewInversionistaModal } from '../../components/InversorModal'
import { Button } from '@nextui-org/react';
import axios from 'axios';
import Swal from 'sweetalert2';

export const InversorsPage = () => {
  const [inversors, setInversors] = useState([]);
  const [inversor, setInversor] = useState({});
  const [loading, setLoading] = useState(true);
  const [isOpen1, setIsOpen1] = useState(false);
  const [isOpen2, setIsOpen2] = useState(false);
  const [isEditing, setisEditing] = useState(false);
  const [most, setMost] = useState(false)
  const [form, setForm] = useState({
    nombre: '',
    apellido: '',
    inversion: ''
  });

  const onOpen1 = () => setIsOpen1(true);
  const onClose1 = () => setIsOpen1(false);
  const onOpen2 = () => setIsOpen2(true);
  const onClose2 = () => setIsOpen2(false);

  const getInversors = async () => {
    try {
      const { data } = await axios.get('http://localhost:3033/inversor/inversionista');
      setInversors(data.inversors || []);
    } catch (error) {
      console.error("Error al cargar inversionistas:", error);
    } finally {
      setLoading(false);
    }
  };

  const addInversor = async () => {
    try {
      if (!form.nombre || !form.apellido || !form['inversion']) {
        Swal.fire({
          title: 'Datos incompletos',
          text: 'Por favor completa todos los campos requeridos',
          icon: 'warning'
        });
        return;
      }


      const { data } = await axios.post(`http://localhost:3033/inversor/inversionista`, form);

      Swal.fire({
        title: 'Inversionista registrado!',
        text: data.message,
        icon: 'success',
        showConfirmButton: false,
        time: 2000
      });

      resetForm();
      onClose1();
      getInversors();
    } catch (error) {
      console.error(error);
      Swal.fire({
        title: 'Error',
        text: error.response?.data?.message || 'Error al registrar inversionista',
        icon: 'error'
      });
    }
  };

  const getInversor = async (id, type) => {
    try {
      const data_status = await axios.get(`http://localhost:3033/inversor/get-state?iinv=${id}`);
      const { data } = await axios.get(`http://localhost:3033/inversor/get-one?iinv=${id}`);
      setInversor({
        id_Inver: id,
        nombre: data.inversor.nombre,
        apellido: data.inversor.apellido,
        inversion: data.inversor.inversion,
        status: data_status.data.inversor.estado
      });
      if (type === 'V')
        return onOpen2();
      else {
        setForm({
          id_Inver: id,
          nombre: data.inversor.nombre,
          apellido: data.inversor.apellido,
          inversion: data.inversor.inversion,
          status: data_status.data.inversor.estado
        })
        setisEditing(true);
        onOpen1();
      }

    } catch (err) {
      console.error(err);
      Swal.fire({
        title: 'Error',
        text: error.response?.data?.message || 'Error al obtener el inversionista',
        icon: 'error'
      });
    }
  }

  const deleteInversor = async (id) => {
    const { data } = await axios.get(`http://localhost:3033/inversor/get-one?iinv=${id}`);
    const result = await Swal.fire({
      title: '¿Estás seguro?',
      text: `¿Deseas eliminar el registro de ${data.nombre} ${data.apellido}?`,
      icon: 'warning',
      showCancelButton: true,
      confirmButtonColor: '#3085d6',
      cancelButtonColor: '#d33',
      confirmButtonText: 'Sí, eliminar',
      cancelButtonText: 'Cancelar'
    });

    if (result.isConfirmed) {
      try {
        await axios.delete(`http://localhost:3033/inversor/delete-one?iinv=${id}`);
        Swal.fire('Eliminado!', 'El registro ha sido eliminado.', 'success');
        getInversors();
      } catch (error) {
        console.error(error);
        Swal.fire('Error', 'No se pudo eliminar el registro', 'error');
      }
    }
  };

  const updateInversor = async () => {
    try {
      await axios.put(`http://localhost:3033/inversor/update-one?iinv=${form.id_Inver}`, form);
      onClose1();
      Swal.fire({
        title: 'Modificado!',
        text: 'El registro ha sido modificado.',
        showCancelButton: false,
        timer: 1500,
        showConfirmButton: false,
        icon: 'success'
      });
      getInversors();
    } catch (error) {
      console.error(error);
      Swal.fire('Error', 'No se pudo modificar el registro', 'error');
    }
  };

  const onSubmit = (type) => {
    switch (type) {
      case "add":
        addInversor()
        break;
      case "upda":
        updateInversor()
        break;
    }
  }

  const getMost = async () => {
    try {
      if (!most) {
        const { data } = await axios.get('http://localhost:3033/inversor/get-most');
        setInversors(data.inversors || []);
        setMost(true);
      }else {
        setMost(false);
        getInversors();
      }
    } catch (err) {
      console.error(error);
      Swal.fire('Error', 'Al obtener los mayores inversionistas', 'error');
    }
  }

  const resetForm = () => {
    setForm({
      nombre: '',
      apellido: '',
      inversion: ''
    });
  };

  useEffect(() => {
    getInversors();
  }, []);
  return (
    <div className='app'>
      <div className='p-4 space-x-4'>
        <Button onPress={onOpen1}>Agregar Inversionista</Button>
        <Button onPress={()=> getMost()}>{most ? 'Obtentener Todos' : 'Obtener Mayor Inversionistas'}</Button>
      </div>
      <div className=''>
        <CustonTable data={inversors} loading={loading} view={getInversor} del={deleteInversor} />
      </div>
      <InversorModal isOpen={isOpen1} onClose={onClose1} form={form} setForm={setForm} onSubmit={onSubmit} isEditing={isEditing} />
      <ViewInversionistaModal isOpen={isOpen2} onClose={onClose2} data={inversor} />
    </div>
  )
}
