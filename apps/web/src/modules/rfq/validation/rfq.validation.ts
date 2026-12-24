import type { RFQFormData } from "../types/rfq.types";

export const isRFQStepValid = (
  formData: RFQFormData,
  step: number,
): boolean => {
  switch (step) {
    case 1: {
      return formData.products.length > 0;
    }
    case 2: {
      return (
        formData.products.length > 0 &&
        formData.products.every(
          (product) =>
            Number.isInteger(product.quantity) && product.quantity > 0,
        )
      );
    }
    case 3: {
      return (
        formData.requirements.timeline !== "" &&
        formData.requirements.shippingDestination !== ""
      );
    }
    case 4: {
      return (
        formData.company.name !== "" &&
        formData.company.country !== "" &&
        formData.company.industry !== ""
      );
    }
    case 5: {
      return (
        formData.contact.name.trim() !== "" &&
        formData.contact.position.trim() !== "" &&
        /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.contact.email.trim()) &&
        formData.contact.phone.trim() !== ""
      );
    }
    case 6:
      return true;
    default:
      return false;
  }
};
