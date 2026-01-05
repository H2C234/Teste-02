
import React, { useState, useMemo, useCallback } from 'react';
import { SERVICOS_DATABASE } from './constants';
import { BudgetItem, CalculationResult } from './types';
import BudgetCalculator from './components/BudgetCalculator';
import BudgetTable from './components/BudgetTable';

const App: React.FC = () => {
  const [budgetItems, setBudgetItems] = useState<BudgetItem[]>([]);
  const [isTableView, setIsTableView] = useState(false);

  const addItem = useCallback((item: BudgetItem) => {
    setBudgetItems(prev => [...prev, item]);
  }, []);

  const removeItem = useCallback((id: string) => {
    setBudgetItems(prev => prev.filter(item => item.id !== id));
  }, []);

  const clearBudget = useCallback(() => {
    if (confirm("Deseja realmente limpar todo o orçamento?")) {
      setBudgetItems([]);
    }
  }, []);

  const grandTotal = useMemo(() => {
    return budgetItems.reduce((acc, item) => acc + item.total, 0);
  }, [budgetItems]);

  return (
    <div className="min-h-screen pb-20">
      {/* Header */}
      <header className="bg-indigo-700 text-white py-6 shadow-lg mb-8">
        <div className="container mx-auto px-4 flex justify-between items-center">
          <div className="flex items-center gap-3">
            <div className="bg-white text-indigo-700 p-2 rounded-lg shadow-inner">
              <i className="fa-solid fa-calculator text-2xl"></i>
            </div>
            <div>
              <h1 className="text-2xl font-bold leading-tight">EngenhoCalc</h1>
              <p className="text-xs text-indigo-100 opacity-80">Gestão de Orçamentos Técnicos</p>
            </div>
          </div>
          <div className="flex items-center gap-4">
            <button 
              onClick={() => setIsTableView(!isTableView)}
              className="hidden md:flex items-center gap-2 bg-indigo-600 hover:bg-indigo-500 transition px-4 py-2 rounded-md font-medium text-sm border border-indigo-400"
            >
              <i className={`fa-solid ${isTableView ? 'fa-pen-to-square' : 'fa-list-check'}`}></i>
              {isTableView ? 'Editar Orçamento' : 'Ver Lista Completa'}
            </button>
            <div className="text-right">
              <p className="text-xs uppercase opacity-70 font-semibold tracking-wider">Total Acumulado</p>
              <p className="text-xl font-bold">R$ {grandTotal.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}</p>
            </div>
          </div>
        </div>
      </header>

      <main className="container mx-auto px-4">
        {/* Mobile View Toggle */}
        <div className="md:hidden flex mb-6 bg-white rounded-lg shadow p-1">
          <button 
            onClick={() => setIsTableView(false)}
            className={`flex-1 py-2 rounded-md font-medium text-sm transition ${!isTableView ? 'bg-indigo-100 text-indigo-700 shadow-sm' : 'text-slate-500'}`}
          >
            Calculadora
          </button>
          <button 
            onClick={() => setIsTableView(true)}
            className={`flex-1 py-2 rounded-md font-medium text-sm transition ${isTableView ? 'bg-indigo-100 text-indigo-700 shadow-sm' : 'text-slate-500'}`}
          >
            Lista ({budgetItems.length})
          </button>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* Main Content Area */}
          <div className={`${isTableView ? 'hidden md:block lg:col-span-12' : 'lg:col-span-8'}`}>
            <div className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden">
               <BudgetCalculator onAddItem={addItem} />
            </div>
          </div>

          {/* Quick List Side Panel (Desktop only when not in full table view) */}
          {!isTableView && (
            <div className="hidden lg:block lg:col-span-4 space-y-6">
              <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-6">
                <div className="flex justify-between items-center mb-4">
                  <h2 className="font-bold text-slate-800 flex items-center gap-2">
                    <i className="fa-solid fa-cart-flatbed text-indigo-600"></i>
                    Itens Recentes
                  </h2>
                  <span className="text-xs font-semibold bg-slate-100 text-slate-600 px-2 py-1 rounded-full">
                    {budgetItems.length} itens
                  </span>
                </div>

                <div className="space-y-3 max-h-[500px] overflow-y-auto pr-2 custom-scrollbar">
                  {budgetItems.length === 0 ? (
                    <div className="text-center py-8 text-slate-400">
                      <i className="fa-solid fa-receipt text-4xl mb-3 opacity-20"></i>
                      <p className="text-sm">Nenhum serviço adicionado.</p>
                    </div>
                  ) : (
                    budgetItems.slice().reverse().map((item) => (
                      <div key={item.id} className="group relative bg-slate-50 rounded-lg p-3 border border-slate-100 hover:border-indigo-200 transition">
                        <button 
                          onClick={() => removeItem(item.id)}
                          className="absolute -top-2 -right-2 bg-red-100 text-red-600 hover:bg-red-600 hover:text-white w-6 h-6 rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition shadow-sm z-10"
                        >
                          <i className="fa-solid fa-xmark text-[10px]"></i>
                        </button>
                        <p className="text-[10px] font-bold text-indigo-600 uppercase tracking-tighter mb-0.5">{item.category}</p>
                        <p className="text-sm font-semibold text-slate-800 truncate">{item.service}</p>
                        <div className="flex justify-between items-end mt-1">
                          <p className="text-xs text-slate-500">Qtd: {item.repetitions}</p>
                          <p className="text-sm font-bold text-slate-900">R$ {item.total.toLocaleString('pt-BR', { minimumDigits: 2 })}</p>
                        </div>
                      </div>
                    ))
                  )}
                </div>

                {budgetItems.length > 0 && (
                  <div className="mt-6 pt-6 border-t border-slate-100">
                    <button 
                      onClick={() => setIsTableView(true)}
                      className="w-full py-3 bg-indigo-50 text-indigo-700 font-bold text-sm rounded-lg hover:bg-indigo-100 transition"
                    >
                      Ver Orçamento Completo
                    </button>
                  </div>
                )}
              </div>
            </div>
          )}

          {/* Full Table View */}
          {isTableView && (
            <div className="lg:col-span-12">
              <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-6 overflow-x-auto">
                <div className="flex justify-between items-center mb-6">
                  <h2 className="text-xl font-bold text-slate-800 flex items-center gap-3">
                    <i className="fa-solid fa-file-invoice-dollar text-indigo-600"></i>
                    Resumo Consolidado do Orçamento
                  </h2>
                  <div className="flex gap-2">
                    <button 
                      onClick={clearBudget}
                      className="flex items-center gap-2 bg-white text-red-600 border border-red-200 hover:bg-red-50 px-4 py-2 rounded-lg font-medium text-sm transition"
                    >
                      <i className="fa-solid fa-trash-can"></i> Limpar
                    </button>
                    <button 
                      onClick={() => window.print()}
                      className="flex items-center gap-2 bg-slate-800 text-white hover:bg-slate-700 px-4 py-2 rounded-lg font-medium text-sm transition"
                    >
                      <i className="fa-solid fa-print"></i> Imprimir / PDF
                    </button>
                  </div>
                </div>
                <BudgetTable items={budgetItems} onRemove={removeItem} />
              </div>
            </div>
          )}
        </div>
      </main>

      {/* Sticky Bottom Bar for Grand Total on Mobile */}
      <footer className="fixed bottom-0 left-0 right-0 bg-white border-t border-slate-200 p-4 shadow-2xl lg:hidden z-20">
        <div className="flex justify-between items-center max-w-lg mx-auto">
          <div>
            <p className="text-[10px] uppercase font-bold text-slate-500 tracking-wider">Total Geral</p>
            <p className="text-xl font-black text-indigo-700">R$ {grandTotal.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}</p>
          </div>
          <button 
            onClick={() => setIsTableView(!isTableView)}
            className="bg-indigo-600 text-white px-6 py-3 rounded-xl font-bold text-sm shadow-lg shadow-indigo-200 active:scale-95 transition"
          >
            {isTableView ? 'Adicionar Itens' : 'Ver Orçamento'}
          </button>
        </div>
      </footer>
    </div>
  );
};

export default App;
