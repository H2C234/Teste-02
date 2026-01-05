
import React, { useState, useEffect, useMemo } from 'react';
import { SERVICOS_DATABASE } from '../constants';
import { BudgetItem, CalculationResult } from '../types';

interface Props {
  onAddItem: (item: BudgetItem) => void;
}

const BudgetCalculator: React.FC<Props> = ({ onAddItem }) => {
  const categories = Object.keys(SERVICOS_DATABASE);
  
  const [category, setCategory] = useState(categories[0]);
  const [service, setService] = useState(Object.keys(SERVICOS_DATABASE[categories[0]])[0]);
  const [parameter, setParameter] = useState(1);
  const [repetitions, setRepetitions] = useState(1);
  const [expenses, setExpenses] = useState(0);
  const [bdi, setBdi] = useState(0);
  const [isSuccess, setIsSuccess] = useState(false);

  const subCategories = useMemo(() => {
    return Object.keys(SERVICOS_DATABASE[category]);
  }, [category]);

  // Update service when category changes
  useEffect(() => {
    setService(subCategories[0]);
  }, [category, subCategories]);

  const tarifa = SERVICOS_DATABASE[category][service];

  const results: CalculationResult = useMemo(() => {
    const subtotal = tarifa * parameter * repetitions;
    const totalWithExpenses = subtotal + expenses;
    const totalWithBDI = totalWithExpenses * (1 + (bdi / 100));
    return { subtotal, totalWithExpenses, totalWithBDI };
  }, [tarifa, parameter, repetitions, expenses, bdi]);

  const handleAdd = () => {
    const newItem: BudgetItem = {
      id: crypto.randomUUID(),
      category,
      service,
      parameter,
      repetitions,
      unitPrice: tarifa,
      subtotal: results.subtotal,
      expenses,
      bdi,
      total: results.totalWithBDI
    };
    onAddItem(newItem);
    
    // Feedback
    setIsSuccess(true);
    setTimeout(() => setIsSuccess(false), 2000);
  };

  return (
    <div className="p-0">
      <div className="bg-slate-50 border-b border-slate-200 p-6">
        <h2 className="text-lg font-bold text-slate-800 flex items-center gap-2">
          <i className="fa-solid fa-calculator text-indigo-600"></i>
          Configuração do Serviço
        </h2>
        <p className="text-sm text-slate-500 mt-1">Selecione a categoria e defina os parâmetros técnicos para o cálculo.</p>
      </div>

      <div className="p-6 md:p-8 space-y-8">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Categoria Selection */}
          <div className="space-y-2">
            <label className="block text-sm font-semibold text-slate-700">Categoria do Serviço</label>
            <div className="relative">
              <select 
                value={category} 
                onChange={(e) => setCategory(e.target.value)}
                className="w-full bg-white border border-slate-300 text-slate-900 rounded-lg p-3 outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition appearance-none"
              >
                {categories.map(cat => <option key={cat} value={cat}>{cat}</option>)}
              </select>
              <i className="fa-solid fa-chevron-down absolute right-3 top-4 text-slate-400 pointer-events-none"></i>
            </div>
          </div>

          {/* Serviço Selection */}
          <div className="space-y-2">
            <label className="block text-sm font-semibold text-slate-700">Especificação do Serviço</label>
            <div className="relative">
              <select 
                value={service} 
                onChange={(e) => setService(e.target.value)}
                className="w-full bg-white border border-slate-300 text-slate-900 rounded-lg p-3 outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition appearance-none"
              >
                {subCategories.map(sub => <option key={sub} value={sub}>{sub}</option>)}
              </select>
              <i className="fa-solid fa-chevron-down absolute right-3 top-4 text-slate-400 pointer-events-none"></i>
            </div>
          </div>
        </div>

        {/* Inputs Digitáveis */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <div className="space-y-2">
            <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider">Parâmetro (Base)</label>
            <div className="relative">
               <input 
                type="number" 
                value={parameter} 
                onChange={(e) => setParameter(Number(e.target.value))}
                min="0"
                className="w-full bg-slate-50 border border-slate-300 rounded-lg p-3 pl-10 font-medium"
              />
              <i className="fa-solid fa-ruler-combined absolute left-3 top-4 text-slate-400"></i>
            </div>
          </div>

          <div className="space-y-2">
            <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider">Repetições / Qtd</label>
            <div className="relative">
               <input 
                type="number" 
                value={repetitions} 
                onChange={(e) => setRepetitions(Number(e.target.value))}
                min="1"
                className="w-full bg-slate-50 border border-slate-300 rounded-lg p-3 pl-10 font-medium"
              />
              <i className="fa-solid fa-repeat absolute left-3 top-4 text-slate-400"></i>
            </div>
          </div>

          <div className="space-y-2">
            <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider">Despesas Extra (R$)</label>
            <div className="relative">
               <input 
                type="number" 
                value={expenses} 
                onChange={(e) => setExpenses(Number(e.target.value))}
                min="0"
                className="w-full bg-slate-50 border border-slate-300 rounded-lg p-3 pl-10 font-medium"
              />
              <span className="absolute left-3 top-3.5 text-slate-400 font-bold text-sm">R$</span>
            </div>
          </div>

          <div className="space-y-2">
            <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider">BDI / Margem (%)</label>
            <div className="relative">
               <input 
                type="number" 
                value={bdi} 
                onChange={(e) => setBdi(Number(e.target.value))}
                min="0"
                className="w-full bg-slate-50 border border-slate-300 rounded-lg p-3 pl-10 font-medium"
              />
              <i className="fa-solid fa-percent absolute left-3 top-4 text-slate-400"></i>
            </div>
          </div>
        </div>

        {/* Resumo Dinâmico */}
        <div className="bg-slate-900 text-white rounded-xl p-6 shadow-xl relative overflow-hidden">
          {/* Decorative background circle */}
          <div className="absolute -right-12 -top-12 w-48 h-48 bg-indigo-500 opacity-10 rounded-full blur-3xl"></div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-center relative z-10">
            <div>
              <p className="text-indigo-400 text-[10px] font-bold uppercase tracking-widest mb-1">Análise da Tarifa</p>
              <p className="text-2xl font-bold">R$ {tarifa.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}</p>
              <p className="text-xs text-slate-400 mt-1">Valor base unitário por serviço</p>
            </div>

            <div className="md:border-x md:border-slate-800 md:px-8">
              <p className="text-indigo-400 text-[10px] font-bold uppercase tracking-widest mb-1">Subtotal Cálculo</p>
              <p className="text-2xl font-bold">R$ {results.subtotal.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}</p>
              <p className="text-xs text-slate-400 mt-1">Tarifa × Parâmetro × Qtd</p>
            </div>

            <div className="text-right">
              <p className="text-indigo-400 text-[10px] font-bold uppercase tracking-widest mb-1">Total Estimado</p>
              <p className="text-4xl font-black text-indigo-400">R$ {results.totalWithBDI.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}</p>
              <p className="text-xs text-slate-400 mt-1">Incluindo despesas e {bdi}% BDI</p>
            </div>
          </div>
        </div>

        {/* Ação */}
        <div className="flex flex-col sm:flex-row gap-4 pt-4">
           <button 
            onClick={handleAdd}
            className={`flex-1 group py-4 rounded-xl font-bold text-lg flex items-center justify-center gap-3 shadow-lg transition-all active:scale-95 ${
              isSuccess 
              ? 'bg-emerald-500 text-white shadow-emerald-200' 
              : 'bg-indigo-600 text-white hover:bg-indigo-700 shadow-indigo-100'
            }`}
          >
            {isSuccess ? (
              <>
                <i className="fa-solid fa-check text-xl animate-bounce"></i>
                Adicionado com Sucesso!
              </>
            ) : (
              <>
                <i className="fa-solid fa-plus text-xl group-hover:rotate-90 transition-transform"></i>
                Adicionar ao Orçamento
              </>
            )}
          </button>
        </div>
      </div>
    </div>
  );
};

export default BudgetCalculator;
