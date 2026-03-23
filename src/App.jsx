import React, { useState } from 'react';
import { Download, BookOpen, AlertCircle } from 'lucide-react';

export default function App() {
  // Inicializando as disciplinas com base nos arquivos PDF e CSV enviados
  const initialSubjects = [
    {
      id: 'mat01353',
      name: 'Cálculo e Geometria Analítica I-A',
      assessments: [
        { name: 'Área 1', weight: 1, grade: '' },
        { name: 'Área 2', weight: 1, grade: '' },
        { name: 'Área 3', weight: 1, grade: '' }
      ]
    },
    {
      id: 'fis01c',
      name: 'Física I-C',
      assessments: [
        { name: 'Área 1', weight: 1, grade: '' },
        { name: 'Área 2', weight: 1, grade: '' },
        { name: 'Área 3', weight: 1, grade: '' },
        { name: 'Área 4', weight: 1, grade: '' }
      ]
    },
    {
      id: 'eng05022',
      name: 'Intro. à Engenharia Ambiental I',
      assessments: [
        { name: 'Prova', weight: 1, grade: '' },
        { name: 'Seminários', weight: 1, grade: '' },
        { name: 'Presenças/Trabalhos', weight: 1, grade: '' }
      ]
    },
    {
      id: 'iph02222',
      name: 'Intro. à Programação (Eng. Amb. e Hídrica)',
      assessments: [
        { name: '1ª Avaliação (Cap 1 a 4)', weight: 1, grade: '' },
        { name: '2ª Avaliação (Cap 5 a 8)', weight: 1, grade: '' }
      ]
    },
    {
      id: 'quim-teorica',
      name: 'Química Geral Teórica B',
      assessments: [
        { name: '1º Exercício de Verificação', weight: 1, grade: '' },
        { name: '2º Exercício de Verificação', weight: 1, grade: '' },
        { name: '3º Exercício de Verificação', weight: 1, grade: '' }
      ]
    },
    {
      id: 'quim-exp',
      name: 'Química Geral Experimental B',
      assessments: [
        { name: 'Relatórios/Práticas', weight: 1, grade: '' },
        { name: 'Prova Prática/Final', weight: 1, grade: '' }
      ]
    },
    {
      id: 'desenho',
      name: 'Desenho Técnico I-A',
      assessments: [
        { name: 'Trabalhos Práticos', weight: 1, grade: '' },
        { name: 'Trabalho Final/Prova', weight: 1, grade: '' }
      ]
    }
  ];

  const [subjects, setSubjects] = useState(initialSubjects);

  // Calcula a média ponderada das avaliações que já possuem nota
  const calculateMedia = (assessments) => {
    let totalWeight = 0;
    let totalScore = 0;

    assessments.forEach((a) => {
      if (a.grade !== null && a.grade !== undefined && a.grade !== '') {
        const g = parseFloat(a.grade);
        const w = parseFloat(a.weight);
        if (!Number.isNaN(g) && !Number.isNaN(w)) {
          totalScore += g * w;
          totalWeight += w;
        }
      }
    });

    if (totalWeight === 0) return null;
    return (totalScore / totalWeight).toFixed(2);
  };

  // Define o conceito UFRGS com base na média
  const getConcept = (media) => {
    if (media === null) return '-';
    const m = parseFloat(media);
    if (m >= 8.5) return 'A';
    if (m >= 7.5) return 'B';
    if (m >= 6.0) return 'C';
    return 'D';
  };

  // Define a cor da badge do conceito
  const getConceptColor = (concept) => {
    switch (concept) {
      case 'A':
        return 'bg-blue-100 text-blue-800 border-blue-300';
      case 'B':
        return 'bg-green-100 text-green-800 border-green-300';
      case 'C':
        return 'bg-yellow-100 text-yellow-800 border-yellow-300';
      case 'D':
        return 'bg-red-100 text-red-800 border-red-300';
      default:
        return 'bg-gray-100 text-gray-800 border-gray-300';
    }
  };

  const handleGradeChange = (subjectId, assessmentIndex, value) => {
    // Validar nota entre 0 e 10
    let numericValue = value;
    if (numericValue !== '') {
      numericValue = value.replace(',', '.');
      if (parseFloat(numericValue) < 0) numericValue = '0';
      if (parseFloat(numericValue) > 10) numericValue = '10';
    }

    const updatedSubjects = subjects.map((sub) => {
      if (sub.id === subjectId) {
        const updatedAssessments = [...sub.assessments];
        updatedAssessments[assessmentIndex].grade = numericValue;
        return { ...sub, assessments: updatedAssessments };
      }
      return sub;
    });
    setSubjects(updatedSubjects);
  };

  const handleWeightChange = (subjectId, assessmentIndex, value) => {
    const updatedSubjects = subjects.map((sub) => {
      if (sub.id === subjectId) {
        const updatedAssessments = [...sub.assessments];
        updatedAssessments[assessmentIndex].weight = value === '' ? 1 : parseFloat(value);
        return { ...sub, assessments: updatedAssessments };
      }
      return sub;
    });
    setSubjects(updatedSubjects);
  };

  // Exportar para CSV
  const exportToCSV = () => {
    let csv = 'Disciplina;Avaliações e Notas;Média Parcial/Final;Conceito\n';

    subjects.forEach((sub) => {
      const evals = sub.assessments
        .map((a) => `${a.name} (Peso ${a.weight}): ${a.grade || 'S/N'}`)
        .join(' | ');
      const media = calculateMedia(sub.assessments) || 'N/A';
      const concept = getConcept(media);

      csv += `"${sub.name}";"${evals}";"${media}";"${concept}"\n`;
    });

    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
    const link = document.createElement('a');
    link.href = URL.createObjectURL(blob);
    link.download = 'Minhas_Notas_Eng_Ambiental_UFRGS.csv';
    link.click();
  };

  return (
    <div className="min-h-screen bg-slate-50 p-4 font-sans text-slate-800 md:p-8">
      <div className="mx-auto max-w-5xl space-y-6">
        <div className="flex flex-col items-center justify-between gap-4 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm md:flex-row">
          <div className="flex items-center gap-4">
            <div className="flex h-16 w-16 items-center justify-center rounded-full bg-blue-600 text-white shadow-inner">
              <BookOpen size={32} />
            </div>
            <div>
              <h1 className="text-2xl font-bold text-slate-900">Planilha de Notas UFRGS</h1>
              <p className="text-slate-500">Engenharia Ambiental • Semestre 2026/1 • Leo</p>
            </div>
          </div>
          <button
            onClick={exportToCSV}
            className="flex items-center gap-2 rounded-xl bg-slate-800 px-5 py-2.5 text-sm font-medium text-white shadow-sm transition-all hover:bg-slate-700 active:scale-95"
          >
            <Download size={18} />
            Exportar CSV
          </button>
        </div>

        <div className="flex gap-3 rounded-xl border border-blue-100 bg-blue-50 p-4 text-sm text-blue-800">
          <AlertCircle className="flex-shrink-0" size={20} />
          <p>
            <strong>Regras da UFRGS:</strong> As médias são calculadas considerando as notas já lançadas.
            Conceitos: <strong>A</strong> (8,5 a 10), <strong>B</strong> (7,5 a 8,4), <strong>C</strong> (6,0 a
            7,4), e <strong>D</strong> (Abaixo de 6,0). Se os pesos forem diferentes de 1, clique no botão
            &quot;Peso&quot; em cinza para ajustar.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-6">
          {subjects.map((subject) => {
            const media = calculateMedia(subject.assessments);
            const concept = getConcept(media);

            return (
              <div
                key={subject.id}
                className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm"
              >
                <div className="flex flex-col justify-between gap-4 border-b border-slate-200 bg-slate-100/50 px-6 py-4 md:flex-row md:items-center">
                  <h2 className="flex items-center gap-2 text-lg font-bold text-slate-800">{subject.name}</h2>

                  <div className="flex items-center gap-4 rounded-lg border border-slate-200 bg-white px-4 py-2 shadow-sm">
                    <div className="flex flex-col items-end">
                      <span className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                        Média
                      </span>
                      <span className="text-xl font-bold leading-none text-slate-900">
                        {media !== null ? media : '--'}
                      </span>
                    </div>
                    <div className="h-8 w-px bg-slate-200" />
                    <div className="flex flex-col items-start">
                      <span className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                        Conceito
                      </span>
                      <span
                        className={`mt-0.5 rounded border px-2 py-0.5 text-sm font-bold ${getConceptColor(concept)}`}
                      >
                        {concept}
                      </span>
                    </div>
                  </div>
                </div>

                <div className="p-6">
                  <div className="flex flex-wrap gap-6">
                    {subject.assessments.map((assessment, idx) => (
                      <div key={idx} className="flex min-w-[200px] flex-1 flex-col gap-1.5">
                        <label className="flex justify-between text-sm font-medium text-slate-600">
                          <span className="truncate pr-2">{assessment.name}</span>
                          <div className="group relative flex items-center">
                            <span className="cursor-help rounded border border-slate-200 bg-slate-100 px-1.5 py-0.5 text-[10px] text-slate-500">
                              Peso {assessment.weight}
                            </span>
                            <input
                              type="number"
                              min="0"
                              step="0.1"
                              value={assessment.weight}
                              onChange={(e) => handleWeightChange(subject.id, idx, e.target.value)}
                              className="absolute right-0 top-0 z-10 w-16 rounded border bg-white p-1 text-xs opacity-0 hover:opacity-100 focus:opacity-100"
                              title="Alterar peso"
                            />
                          </div>
                        </label>
                        <div className="relative">
                          <input
                            type="number"
                            min="0"
                            max="10"
                            step="0.1"
                            placeholder="Nota (0-10)"
                            value={assessment.grade}
                            onChange={(e) => handleGradeChange(subject.id, idx, e.target.value)}
                            className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-2.5 text-slate-900 outline-none transition-all focus:border-blue-500 focus:ring-2 focus:ring-blue-500"
                          />
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
