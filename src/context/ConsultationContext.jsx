import { createContext, useContext, useState, useEffect } from "react";

const ConsultationContext = createContext({
  isOpen: false,
  presetService: "",
  openConsultationModal: (service = "") => { },
  closeConsultationModal: () => { },
});

export function ConsultationProvider({ children }) {
  const [isOpen, setIsOpen] = useState(false);
  const [presetService, setPresetService] = useState("");

  useEffect(() => {
    // Show automatic consultation popup only once per session
    const alreadyShown = sessionStorage.getItem(
      "arthovista_consultation_shown"
    );

    if (alreadyShown) return;

    const timer = setTimeout(() => {
      // Mark as shown before opening
      sessionStorage.setItem(
        "arthovista_consultation_shown",
        "true"
      );

      setPresetService("General Consultation");
      setIsOpen(true);
    }, 10000);

    return () => clearTimeout(timer);
  }, []);

  const openConsultationModal = (service = "") => {
    // Mark as shown if visitor opens it manually
    sessionStorage.setItem(
      "arthovista_consultation_shown",
      "true"
    );

    setPresetService(service);
    setIsOpen(true);
  };

  const closeConsultationModal = () => {
    setIsOpen(false);
    setPresetService("");
  };

  return (
    <ConsultationContext.Provider
      value={{
        isOpen,
        presetService,
        openConsultationModal,
        closeConsultationModal,
      }}
    >
      {children}
    </ConsultationContext.Provider>
  );
}

export function useConsultation() {
  return useContext(ConsultationContext);
}
