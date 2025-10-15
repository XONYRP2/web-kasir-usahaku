import { create } from "zustand";

interface User {
id: string;
name: string;
token: string;
}

interface Company {
id: string;
name: string;
}

interface StoreState {
user: User | null;
  companies: Company[];
  selectedCompany: Company | null;
  setUser: (user: User) => void;
  setCompanies: (companies: Company[]) => void;
  setSelectedCompany: (company: Company) => void;   
}

export const useAppStore = create<StoreState>((set) => ({
  user: null,
  companies: [],
  selectedCompany: null,
  setUser: (user) => set({ user }),
  setCompanies: (companies) => set({ companies }),
  setSelectedCompany: (company) => set({ selectedCompany: company }),  
}))