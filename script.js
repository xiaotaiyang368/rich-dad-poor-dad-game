class RichDadPoorDadGame {
    constructor() {
        this.player = {
            name: '',
            cash: 1000,
            assets: [],
            liabilities: [],
            financial_education: 0,
            month: 1,
            year: 2026,
            passive_income: 0
        };
        this.opportunities = [
            {name: '股票投资', cost: 500, return: 0.1, risk: 0.3, type: 'asset', passive_income: 0.02},
            {name: '房地产', cost: 2000, return: 0.05, risk: 0.2, type: 'asset', passive_income: 0.03},
            {name: '创业', cost: 1000, return: 0.2, risk: 0.5, type: 'asset', passive_income: 0.05},
            {name: '储蓄账户', cost: 100, return: 0.01, risk: 0.0, type: 'asset', passive_income: 0.005},
            {name: '债券投资', cost: 300, return: 0.03, risk: 0.1, type: 'asset', passive_income: 0.015},
            {name: '信用卡债务', cost: -200, return: -0.15, risk: 0.0, type: 'liability', passive_income: 0},
            {name: '房贷', cost: -1000, return: -0.08, risk: 0.0, type: 'liability', passive_income: 0}
        ];
        this.events = [
            {name: '财务教育课程', effect: 'financial_education', value: 10, cost: 100},
            {name: '意外支出', effect: 'cash', value: -150, cost: 0},
            {name: '加薪', effect: 'cash', value: 300, cost: 0},
            {name: '投资亏损', effect: 'cash', value: -200, cost: 0},
            {name: '继承遗产', effect: 'cash', value: 1000, cost: 0},
            {name: '市场繁荣', effect: 'assets', value: 0.1, cost: 0},
            {name: '市场萧条', effect: 'assets', value: -0.1, cost: 0}
        ];
        this.initEventListeners();
        this.renderOpportunities();
        this.renderEvents();
    }

    initEventListeners() {
        // 开始游戏按钮
        document.getElementById('start-game-btn').addEventListener('click', () => {
            const name = document.getElementById('player-name-input').value || '玩家';
            this.player.name = name;
            document.getElementById('player-name').textContent = name;
            document.getElementById('start-modal').classList.add('hidden');
            this.updateUI();
        });

        // 结束回合按钮
        document.getElementById('end-turn-btn').addEventListener('click', () => {
            this.endTurn();
            this.updateUI();
            if (this.checkFinancialFreedom()) {
                this.showGameOver();
            }
        });

        // 重新开始按钮
        document.getElementById('restart-btn').addEventListener('click', () => {
            this.resetGame();
            document.getElementById('start-modal').classList.remove('hidden');
        });

        // 再玩一次按钮
        document.getElementById('play-again-btn').addEventListener('click', () => {
            this.resetGame();
            document.getElementById('game-over-modal').classList.add('hidden');
            document.getElementById('start-modal').classList.remove('hidden');
        });
    }

    renderOpportunities() {
        const container = document.getElementById('opportunities-list');
        container.innerHTML = '';

        this.opportunities.forEach((opportunity, index) => {
            const card = document.createElement('div');
            card.className = 'bg-light rounded-lg p-4 card-hover';
            card.innerHTML = `
                <h3 class="font-semibold text-primary mb-2">${opportunity.name}</h3>
                <div class="text-sm text-gray-600 space-y-1 mb-4">
                    <p>成本: $${opportunity.cost}</p>
                    <p>预期回报: ${(opportunity.return * 100).toFixed(1)}%</p>
                    <p>风险: ${(opportunity.risk * 100).toFixed(1)}%</p>
                    <p>类型: ${opportunity.type === 'asset' ? '资产' : '负债'}</p>
                    ${opportunity.passive_income > 0 ? `<p>被动收入: ${(opportunity.passive_income * 100).toFixed(1)}%/月</p>` : ''}
                </div>
                <button class="btn-primary w-full" data-index="${index}">
                    <i class="fa fa-arrow-right mr-2"></i>投资
                </button>
            `;
            container.appendChild(card);
        });

        // 添加投资按钮事件监听器
        document.querySelectorAll('#opportunities-list button').forEach(button => {
            button.addEventListener('click', (e) => {
                const index = parseInt(e.target.dataset.index);
                this.handleInvestment(index);
                this.updateUI();
            });
        });
    }

    renderEvents() {
        const container = document.getElementById('events-list');
        container.innerHTML = '';

        this.events.forEach((event, index) => {
            const card = document.createElement('div');
            card.className = 'bg-light rounded-lg p-4 card-hover';
            card.innerHTML = `
                <h3 class="font-semibold text-primary mb-2">${event.name}</h3>
                <div class="text-sm text-gray-600 space-y-1 mb-4">
                    ${event.effect === 'financial_education' ? `<p>效果: 财务教育 +${event.value}</p>` : ''}
                    ${event.effect === 'cash' ? `<p>效果: 现金 ${event.value > 0 ? '+' : ''}${event.value}</p>` : ''}
                    ${event.effect === 'assets' ? `<p>效果: 资产价值 ${event.value > 0 ? '+' : ''}${(event.value * 100).toFixed(1)}%</p>` : ''}
                    ${event.cost > 0 ? `<p>成本: $${event.cost}</p>` : ''}
                </div>
                <button class="btn-secondary w-full" data-index="${index}">
                    <i class="fa fa-arrow-right mr-2"></i>处理
                </button>
            `;
            container.appendChild(card);
        });

        // 添加事件按钮事件监听器
        document.querySelectorAll('#events-list button').forEach(button => {
            button.addEventListener('click', (e) => {
                const index = parseInt(e.target.dataset.index);
                this.handleEvent(index);
                this.updateUI();
            });
        });
    }

    handleInvestment(index) {
        const opportunity = this.opportunities[index];
        if (this.player.cash >= opportunity.cost) {
            this.player.cash -= opportunity.cost;
            if (opportunity.type === 'asset') {
                this.player.assets.push({
                    name: opportunity.name,
                    value: opportunity.cost,
                    return: opportunity.return,
                    risk: opportunity.risk,
                    passive_income: opportunity.passive_income
                });
            } else {
                this.player.liabilities.push({
                    name: opportunity.name,
                    value: Math.abs(opportunity.cost),
                    return: opportunity.return,
                    passive_income: 0
                });
            }
        } else {
            alert('现金不足，无法投资！');
        }
    }

    handleEvent(index) {
        const event = this.events[index];
        if (this.player.cash >= event.cost) {
            this.player.cash -= event.cost;
            if (event.effect === 'financial_education') {
                this.player.financial_education += event.value;
            } else if (event.effect === 'cash') {
                this.player.cash += event.value;
            } else if (event.effect === 'assets') {
                this.player.assets.forEach(asset => {
                    asset.value *= (1 + event.value);
                });
            }
        } else {
            alert('现金不足，无法处理该事件！');
        }
    }

    endTurn() {
        // 计算资产收益和被动收入
        this.player.passive_income = 0;
        this.player.assets.forEach(asset => {
            // 随机风险因素
            const riskFactor = 1 - (asset.risk * Math.random());
            asset.value *= (1 + asset.return * riskFactor);
            const passiveIncome = asset.value * asset.passive_income;
            this.player.cash += passiveIncome;
            this.player.passive_income += passiveIncome;
        });

        // 计算负债利息
        this.player.liabilities.forEach(liability => {
            liability.value *= (1 + Math.abs(liability.return));
            const interest = liability.value * Math.abs(liability.return);
            this.player.cash -= interest;
        });

        // 时间推进
        this.player.month += 1;
        if (this.player.month > 12) {
            this.player.month = 1;
            this.player.year += 1;
        }
    }

    checkFinancialFreedom() {
        // 假设日常支出为500/月
        const monthlyExpenses = 500;
        return this.player.passive_income >= monthlyExpenses;
    }

    updateUI() {
        // 更新游戏日期
        document.getElementById('game-date').textContent = `${this.player.year}年${this.player.month}月`;

        // 更新状态卡片
        document.getElementById('cash-amount').textContent = `$${this.player.cash.toFixed(2)}`;
        document.getElementById('passive-income').textContent = `$${this.player.passive_income.toFixed(2)}/月`;
        document.getElementById('financial-education').textContent = this.player.financial_education;

        // 计算净资产
        const netWorth = this.player.cash + 
                        this.player.assets.reduce((sum, asset) => sum + asset.value, 0) - 
                        this.player.liabilities.reduce((sum, liability) => sum + liability.value, 0);
        document.getElementById('net-worth').textContent = `$${netWorth.toFixed(2)}`;

        // 更新资产列表
        const assetsList = document.getElementById('assets-list');
        if (this.player.assets.length === 0) {
            assetsList.innerHTML = '<div class="text-center text-gray-500 py-4">暂无资产</div>';
        } else {
            assetsList.innerHTML = '';
            this.player.assets.forEach(asset => {
                const assetCard = document.createElement('div');
                assetCard.className = 'bg-blue-50 rounded-lg p-3';
                assetCard.innerHTML = `
                    <div class="flex justify-between items-center mb-2">
                        <span class="font-medium">${asset.name}</span>
                        <span class="text-primary font-bold">$${asset.value.toFixed(2)}</span>
                    </div>
                    <div class="text-xs text-gray-600">
                        月收入: $${(asset.value * asset.passive_income).toFixed(2)}
                    </div>
                `;
                assetsList.appendChild(assetCard);
            });
        }

        // 更新负债列表
        const liabilitiesList = document.getElementById('liabilities-list');
        if (this.player.liabilities.length === 0) {
            liabilitiesList.innerHTML = '<div class="text-center text-gray-500 py-4">暂无负债</div>';
        } else {
            liabilitiesList.innerHTML = '';
            this.player.liabilities.forEach(liability => {
                const liabilityCard = document.createElement('div');
                liabilityCard.className = 'bg-red-50 rounded-lg p-3';
                liabilityCard.innerHTML = `
                    <div class="flex justify-between items-center">
                        <span class="font-medium">${liability.name}</span>
                        <span class="text-danger font-bold">$${liability.value.toFixed(2)}</span>
                    </div>
                `;
                liabilitiesList.appendChild(liabilityCard);
            });
        }
    }

    showGameOver() {
        const netWorth = this.player.cash + 
                        this.player.assets.reduce((sum, asset) => sum + asset.value, 0) - 
                        this.player.liabilities.reduce((sum, liability) => sum + liability.value, 0);

        document.getElementById('final-net-worth').textContent = `$${netWorth.toFixed(2)}`;
        document.getElementById('final-passive-income').textContent = `$${this.player.passive_income.toFixed(2)}/月`;
        document.getElementById('final-time').textContent = `${this.player.year - 2026}年${this.player.month - 1}月`;
        document.getElementById('game-over-modal').classList.remove('hidden');
    }

    resetGame() {
        this.player = {
            name: '',
            cash: 1000,
            assets: [],
            liabilities: [],
            financial_education: 0,
            month: 1,
            year: 2026,
            passive_income: 0
        };
        document.getElementById('player-name-input').value = '';
        this.updateUI();
    }
}

// 初始化游戏
const game = new RichDadPoorDadGame();