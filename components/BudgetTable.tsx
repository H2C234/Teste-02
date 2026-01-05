
import React from 'react';
import { BudgetItem } from '../types';

interface Props {
  items: BudgetItem[];
  onRemove: (id: string) => void;
}

const BudgetTable: React.FC<Props> = ({ items, onRemove }) => {
  if (items.length === 0) {
    return (
      <div className="text-center py-20 bg-slate-50 rounded-lg border-2 border-dashed border-slate-200">
        <i className="fa-solid fa-folder-open text-6xl text-slate-200 mb-4"></i>
        <h3 className="text-lg font-semibold text-slate-600">Nenhum item cadastrado</h3>
        <p className="text-slate-400 text-sm">Adicione serviços na calculadora para gerar o relatório.</p>
      </div>
    );
  }

  const grandTotal = items.reduce((sum, item) => sum + item.total, 0);
  const totalSubtotal = items.reduce((sum, item) => sum + item.subtotal, 0);
  const totalExpenses = items.reduce((sum, item) => sum + item.expenses, 0);

  return (
    <div className="w-full">
      <table className="w-full text-left border-collapse min-w-[800px]">
        <thead>
          <tr className="bg-slate-50 border-b border-slate-200">
            <th className="px-4 py-4 text-[10px] font-bold text-slate-500 uppercase tracking-widest">Categoria / Serviço</th>
            <th className="px-4 py-4 text-[10px] font-bold text-slate-500 uppercase tracking-widest text-center">Base</th>
            <th className="px-4 py-4 text-[10px] font-bold text-slate-500 uppercase tracking-widest text-center">Rep.</th>
            <th className="px-4 py-4 text-[10px] font-bold text-slate-500 uppercase tracking-widest text-right">Unitário</th>
            <th className="px-4 py-4 text-[10px] font-bold text-slate-500 uppercase tracking-widest text-right">Subtotal</th>
            <th className="px-4 py-4 text-[10px] font-bold text-slate-500 uppercase tracking-widest text-right">BDI (%)</th>
            <th className="px-4 py-4 text-[10px] font-bold text-slate-500 uppercase tracking-widest text-right">Total Final</th>
            <th className="px-4 py-4 text-[10px] font-bold text-slate-500 uppercase tracking-widest text-center print:hidden">Ações</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-slate-100">
          {items.map((item) => (
            <tr key={item.id} className="hover:bg-indigo-50/30 transition group">
              <td className="px-4 py-4">
                <p className="text-[10px] font-bold text-indigo-600 uppercase mb-0.5">{item.category}</p>
                <p className="text-sm font-semibold text-slate-800">{item.service}</p>
              </td>
              <td className="px-4 py-4 text-sm text-slate-600 text-center font-medium">{item.parameter}</td>
              <td className="px-4 py-4 text-sm text-slate-600 text-center font-medium">{item.repetitions}</td>
              <td className="px-4 py-4 text-sm text-slate-600 text-right">R$ {item.unitPrice.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}</td>
              <td className="px-4 py-4 text-sm font-medium text-slate-700 text-right">R$ {item.subtotal.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}</td>
              <td className="px-4 py-4 text-sm text-slate-600 text-right">{item.bdi}%</td>
              <td className="px-4 py-4 text-sm font-bold text-indigo-700 text-right">R$ {item.total.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}</td>
              <td className="px-4 py-4 text-center print:hidden">
                <button 
                  onClick={() => onRemove(item.id)}
                  className="p-2 text-slate-300 hover:text-red-600 transition"
                  title="Remover item"
                >
                  <i className="fa-solid fa-trash-can text-sm"></i>
                </button>
              </td>
            </tr>
          ))}
        </tbody>
        <tfoot>
          <tr className="bg-slate-50 font-bold border-t-2 border-slate-200">
            <td colSpan={4} className="px-4 py-5 text-right text-slate-500 text-sm uppercase">Totais Consolidados:</td>
            <td className="px-4 py-5 text-right text-slate-800">R$ {totalSubtotal.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}</td>
            <td className="px-4 py-5 text-right text-slate-500 text-xs">Total Despesas: R$ {totalExpenses.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}</td>
            <td className="px-4 py-5 text-right text-xl font-black text-indigo-700">R$ {grandTotal.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}</td>
            <td className="print:hidden"></td>
          </tr>
        </tfoot>
      </table>
      
      <div className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-4 print:hidden">
        <div className="bg-amber-50 border border-amber-100 rounded-lg p-4 flex gap-4">
          <div className="bg-amber-100 text-amber-600 w-10 h-10 rounded-full flex items-center justify-center flex-shrink-0">
            <i className="fa-solid fa-circle-info"></i>
          </div>
          <div>
            <h4 className="font-bold text-amber-800 text-sm">Informação Técnica</h4>
            <p className="text-xs text-amber-700 leading-relaxed mt-1">Os cálculos acima utilizam o BDI aplicado sobre o somatório de Subtotal + Despesas para cada item individualmente.</p>
          </div>
        </div>
        <div className="bg-indigo-50 border border-indigo-100 rounded-lg p-4 flex gap-4">
          <div className="bg-indigo-100 text-indigo-600 w-10 h-10 rounded-full flex items-center justify-center flex-shrink-0">
            <i className="fa-solid fa-shield-halved"></i>
          </div>
          <div>
            <h4 className="font-bold text-indigo-800 text-sm">Validação Profissional</h4>
            <p className="text-xs text-indigo-700 leading-relaxed mt-1">Este orçamento é uma estimativa baseada nas tabelas de referência. Verifique as condições contratuais específicas.</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default BudgetTable;
