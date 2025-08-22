export interface User {
  _id: string;
  nombre: string;
  apellido_paterno: string;
  apellido_materno: string;
  email: string;
  email_valido: boolean;
  telefono_celular: string;
  telefono_celular_valido: boolean;
  estatus: string;
  uuid: string;
  cognito_id: string;
  fecha_creacion: string;
  fecha_edicion: string;
  fecha_activacion: string;
  last_login: string;
  intentos_activacion: string[];
  perfiles: UserProfile[];
  identidad: UserIdentity;
}

export interface UserProfile {
  id_landing: string;
  tipo_landing: string;
  fecha_nacimiento: string;
  numero_empleado: string;
  libe_curp: string;
  unidad_operativa: string;
  empresa: string;
  cuenta_maestra: string;
}

export interface UserIdentity {
  session_id: string;
  nombre: string;
  apellido_paterno: string;
  apellido_materno: string;
  fecha_nacimiento: string;
  genero: string;
  nacionalidad: string;
  curp: string;
  rfc: string;
  numero_electoral: string;
  clave_electoral: string;
  fecha_vigencia: string;
  verificado: boolean;
  estatus: string;
  usuario_uuid: string;
}

export interface ActivityItem {
  date: string;
  time: string;
  event: string;
  details?: string;
  status: 'success' | 'warning' | 'info';
}

export interface TechnicalItem {
  label: string;
  value: string;
} 