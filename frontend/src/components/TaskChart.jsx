import React, { useRef, useEffect } from "react";
import { Chart, registerables} from "chart.js";

// Ligne 6 vient de ChatGPT. Mon code de Tp1 ne fonctionnait pas correctement.
//https://chatgpt.com/share/693c4228-130c-800f-9c77-72d18ea71f44
Chart.register(...registerables);

export default function TaskChart({ tasks }) {
    const chartRef = React.useRef(null);
    const canvaRef = React.useRef(null);

    useEffect(() => {
        if (!tasks) return;

        // 1. TODO: Calculer les statistiques
        const completed = tasks.filter(task => task.is_completed == 1).length;
        const notCompleted = tasks.filter(task => task.is_completed == 0).length;


        const canvas = canvaRef.current;
        if (!canvas) {
            console.error("canvasRef is null!");
            return;
        }

        // 2. TODO: Récupérer le contexte du canvas
        const ctx = canvas.getContext("2d");

        // 3. Détruire l'ancien graphique s'il existe
        if (chartRef.current) {
            chartRef.current.destroy();
        }

        // 4. Créer le nouveau graphique
        chartRef.current = new Chart(ctx, {
            type: 'doughnut', // Type de graphique en beigne
            data: {
                labels: ['Complétées', 'Non complétées'],
                datasets: [{
                    data: [completed, notCompleted],
                    backgroundColor: [
                        '#10b981', // Vert pour les tâches complétées
                        '#f59e0b'  // Orange pour les tâches non complétées
                    ],
                    borderWidth: 2,
                    borderColor: '#ffffff',
                    hoverOffset: 10
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: true,
                plugins: {
                    legend: {
                        position: 'bottom',
                        labels: {
                            padding: 15,
                            font: {
                                size: 14,
                                family: "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif"
                            },
                            usePointStyle: true,
                            pointStyle: 'circle'
                        }
                    },
                    title: {
                        display: true,
                        text: 'Statistiques des tâches',
                        font: {
                            size: 18,
                            weight: 'bold',
                            family: "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif"
                        },
                        padding: {
                            top: 10,
                            bottom: 20
                        },
                        color: '#212529'
                    },
                    tooltip: {
                        backgroundColor: 'rgba(0, 0, 0, 0.8)',
                        padding: 12,
                        bodyFont: {
                            size: 14
                        },
                        callbacks: {
                            label: function (context) {
                                const label = context.label || '';
                                const value = context.parsed || 0;
                                const total = context.dataset.data.reduce((a, b) => a + b, 0);
                                const percentage = total > 0 ? ((value / total) * 100).toFixed(1) : 0;
                                return `${label}: ${value} (${percentage}%)`;
                            }
                        }
                    }
                },
                animation: {
                    animateRotate: true,
                    animateScale: true,
                    duration: 1000,
                    easing: 'easeInOutQuart'
                }
            }
        });
    }, [tasks]);
    return (
        <div className="task-chart-container" style={{ width: "500px", height: "500px" }}>
            <canvas className="myChart" ref={canvaRef}></canvas>
        </div>
    );
}