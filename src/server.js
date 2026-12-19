// import { config } from './config/env.config.js';
// import { app } from './app.js';
import { ServiceManager } from './managers/ServiceManager.js';

const manager = new ServiceManager();

const probar = (titulo, fn) => {
 try { console.log(titulo, fn()); }
 catch (e) { console.log(' ', e.message); } 
};

// ESTÉTICA FACIAL
probar('alta 1', () => manager.addService({
    name: 'Limpieza facial',
    description: 'Limpieza facial profunda',
    duration: 60,
    price: 25000,
    category: 'Estética facial',
    available: true,
    professional: 'María'
}));

probar('alta 2', () => manager.addService({
    name: 'Peeling facial',
    description: 'Renovación de la piel',
    duration: 45,
    price: 30000,
    category: 'Estética facial',
    available: false,
    professional: 'Laura'
}));

probar('alta 3', () => manager.addService({
    name: 'Hidratación facial',
    description: 'Tratamiento hidratante',
    duration: 50,
    price: 22000,
    category: 'Estética facial',
    available: true,
    professional: 'María'
}));

probar('alta 4', () => manager.addService({
    name: 'Radiofrecuencia facial',
    description: 'Tratamiento reafirmante',
    duration: 40,
    price: 35000,
    category: 'Estética facial',
    available: true,
    professional: 'Carla'
}));

// MASAJES
probar('alta 5', () => manager.addService({
    name: 'Masaje relajante',
    description: 'Masaje corporal relajante',
    duration: 60,
    price: 28000,
    category: 'Masajes',
    available: true,
    professional: 'Laura'
}));

probar('alta 6', () => manager.addService({
    name: 'Masaje descontracturante',
    description: 'Alivio de tensiones musculares',
    duration: 45,
    price: 26000,
    category: 'Masajes',
    available: false,
    professional: 'María'
}));

probar('alta 7', () => manager.addService({
    name: 'Masaje con piedras calientes',
    description: 'Masaje con piedras calientes',
    duration: 75,
    price: 40000,
    category: 'Masajes',
    available: true,
    professional: 'Carla'
}));

probar('alta 8', () => manager.addService({
    name: 'Reflexología podal',
    description: 'Masaje de puntos reflejos de los pies',
    duration: 30,
    price: 18000,
    category: 'Masajes',
    available: true,
    professional: 'Laura'
}));

// BUSCAR SERVICIO POR ID
probar('buscar por ID', () => manager.getServiceById(5));

// ACTUALIZAR SERVICIO
probar('actualizar', () => manager.updateService(1, {
    price: 30000,
    duration: 75
}));

// OBTENER SERVICIOS DISPONIBLES
probar('servicios disponibles', () => manager.getServicesAvailable(false));

// BUSCAR POR PROFESIONAL
probar('servicios por profesional', () => manager.getServicesByProfessional('María'));

// BUSCAR POR CATEGORÍA
probar('servicios por categoría', () => manager.getServicesByCategory('Estética facial'));

// MOSTRAR TODOS LOS SERVICIOS
probar('todos los servicios', () => manager.getServices());

