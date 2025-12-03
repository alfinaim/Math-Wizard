import { Plus, Minus, X, Divide } from 'lucide-react';

import './OperationCard.css';

const operationDataList = {
  addition: {
    icon: Plus,
    gradient: 'gradient-bluetocyan',
    emoji: '➕'
  },
  subtraction: {
    icon: Minus,
    gradient: 'gradient-pinktorose',
    emoji: '➖'
  },
  multiplication: {
    icon: X,
    gradient: 'gradient-purpletoindigo',
    emoji: '✖️'
  },
  division: {
    icon: Divide,
    gradient: 'gradient-orangetoamber',
    emoji: '➗'
  },
  fractions: {
    icon: Divide,
    gradient: 'gradient-tealtoemerald',
    emoji: '🍰'
  },
  decimals: {
    icon: Plus,
    gradient: 'gradient-violettofuchsia',
    emoji: '🔢'
  }
};

export default function OperationCard({ operation, onClick }) {

  const operationData = operationDataList[operation];
  const Icon = operationData.icon;
  const title = operation[0].toUpperCase() + operation.slice(1);

  return (

    <div
      className="operation-card" onClick={onClick}>
      <div className={`operation-background ${operationData.gradient}`} />
      <div className="operation-card__content">
        <div className="operation__imoji-container">
          {operationData.emoji}
        </div>
        <h3 className="operation__title">
          {title}
        </h3>
        <div className="operation__icon-container">
          <Icon className="operation__icon" />
        </div>
      </div>
    </div>
  );
}