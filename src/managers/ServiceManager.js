export class ServiceManager {
  constructor() {
    this.services = [];
    this.nextId = 1;
  }

  getServices() {
    return this.services;
  }

  getServiceById(id) {
    const service = this.services.find((service) => service.id === id);

    if (!service) {
      throw new Error("El Servicio no existe");
    }

    return service;
  }

  getServicesByCategory(category) {
    let servicesByCategory = [];

    if (this.services.length != 0) {
      servicesByCategory = this.services.filter(
        (service) => service.category === category,
      );
    }

    return servicesByCategory;
  }

  addService(serviceData) {
    const requiredFields = [
      "name",
      "description",
      "duration",
      "price",
      "category",
      "available",
      "professional",
    ];

    const validations = [
      "string",
      "string",
      "number",
      "number",
      "string",
      "boolean",
      "string",
    ];

    let i = 0;
    for (const field of requiredFields) {
      if (serviceData[field] === undefined || serviceData[field] === null) {
        throw new Error(`Falta el campo ${field}`);
      }

      if (typeof serviceData[field] !== validations[i]) {
        throw new Error(
          `El campo ${field} debe ser de tipo ${validations[field]}`,
        );
      }

      i++;
    }

    if (serviceData.duration <= 0) {
      throw new Error("La duracion debe ser mayor a 0");
    }

    if (serviceData.price <= 0) {
      throw new Error("El precio debe ser mayor a 0");
    }

    const newService = {
      id: this.nextId,
      ...serviceData,
    };

    this.services.push(newService);
    this.nextId++;

    return newService;
  }

  updateService(id, updatedData) {
    const serviceIndex = this.services.findIndex(
      (service) => service.id === id,
    );

    if (serviceIndex === -1) {
      throw new Error("Servicio no encontrado");
    }

    const update = {
      ...this.services[serviceIndex],
      ...updatedData,
    };

    this.services.splice(serviceIndex, 1, update);

    return update;
  }

  deleteService(id) {
    const serviceIndex = this.services.findIndex(
      (service) => service.id === id,
    );
    const removedElement = null;

    if (serviceIndex != -1) {
      removedElement = this.services.splice(serviceIndex, 1);
    }

    return removedElement;
  }

  getServicesAvailable(available) {
    return this.services.filter((service) => service.available === available);
  }

  getServicesByProfessional(professional) {
    const existProfessional = this.services.some(
      (service) => service.professional === professional,
    );

    if (!existProfessional) {
      throw new Error(
        `No existe ningun servicio dado por el profesional ${professional}`,
      );
    }

    return this.services.filter(
      (service) => service.professional === professional,
    );
  }
}
