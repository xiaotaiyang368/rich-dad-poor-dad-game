import random

class RichDadPoorDadGame:
    def __init__(self):
        self.player = {
            'name': '',
            'cash': 1000,
            'assets': [],
            'liabilities': [],
            'financial_education': 0,
            'month': 1,
            'year': 2026,
            'passive_income': 0
        }
        self.opportunities = []
        self.events = []
        self.setup_game()
    
    def setup_game(self):
        # 初始化游戏机会
        self.opportunities = [
            {'name': '股票投资', 'cost': 500, 'return': 0.1, 'risk': 0.3, 'type': 'asset', 'passive_income': 0.02},
            {'name': '房地产', 'cost': 2000, 'return': 0.05, 'risk': 0.2, 'type': 'asset', 'passive_income': 0.03},
            {'name': '创业', 'cost': 1000, 'return': 0.2, 'risk': 0.5, 'type': 'asset', 'passive_income': 0.05},
            {'name': '储蓄账户', 'cost': 100, 'return': 0.01, 'risk': 0.0, 'type': 'asset', 'passive_income': 0.005},
            {'name': '债券投资', 'cost': 300, 'return': 0.03, 'risk': 0.1, 'type': 'asset', 'passive_income': 0.015},
            {'name': '信用卡债务', 'cost': -200, 'return': -0.15, 'risk': 0.0, 'type': 'liability', 'passive_income': 0},
            {'name': '房贷', 'cost': -1000, 'return': -0.08, 'risk': 0.0, 'type': 'liability', 'passive_income': 0}
        ]
        
        # 初始化事件
        self.events = [
            {'name': '财务教育课程', 'effect': 'financial_education', 'value': 10, 'cost': 100},
            {'name': '意外支出', 'effect': 'cash', 'value': -150, 'cost': 0},
            {'name': '加薪', 'effect': 'cash', 'value': 300, 'cost': 0},
            {'name': '投资亏损', 'effect': 'cash', 'value': -200, 'cost': 0},
            {'name': '继承遗产', 'effect': 'cash', 'value': 1000, 'cost': 0},
            {'name': '市场繁荣', 'effect': 'assets', 'value': 0.1, 'cost': 0},
            {'name': '市场萧条', 'effect': 'assets', 'value': -0.1, 'cost': 0}
        ]
    
    def start_game(self):
        print("欢迎来到《富爸爸、穷爸爸》主题游戏！")
        print("在这个游戏中，你将学习财务知识，做出投资决策，努力实现财务自由。")
        self.player['name'] = input("请输入你的名字：")
        print(f"你好，{self.player['name']}！游戏开始了。")
        print(f"初始资金：${self.player['cash']}")
        print("\n游戏目标：通过明智的投资和财务决策，实现财务自由。")
        print("财务自由定义：被动收入超过日常支出。\n")
        
        while True:
            self.show_status()
            self.show_opportunities()
            self.show_events()
            choice = input("请选择要执行的操作 (1-投资, 2-处理事件, 3-结束回合, 4-退出游戏): ")
            
            if choice == '1':
                self.handle_investment()
            elif choice == '2':
                self.handle_event()
            elif choice == '3':
                self.end_turn()
                if self.check_financial_freedom():
                    print("恭喜你实现了财务自由！游戏胜利！")
                    break
            elif choice == '4':
                print("游戏结束，谢谢参与！")
                break
            else:
                print("无效选择，请重新输入。")
    
    def show_status(self):
        print(f"\n=== 状态 ===")
        print(f"姓名：{self.player['name']}")
        print(f"现金：${self.player['cash']}")
        print(f"财务教育水平：{self.player['financial_education']}")
        print(f"被动收入：${self.player['passive_income']:.2f}/月")
        print(f"当前时间：{self.player['year']}年{self.player['month']}月")
        print(f"资产：{len(self.player['assets'])} 项")
        for asset in self.player['assets']:
            print(f"  - {asset['name']}: ${asset['value']:.2f} (月收入: ${asset['value'] * asset['passive_income']:.2f})")
        print(f"负债：{len(self.player['liabilities'])} 项")
        for liability in self.player['liabilities']:
            print(f"  - {liability['name']}: ${liability['value']:.2f}")
        net_worth = self.player['cash'] + sum(a['value'] for a in self.player['assets']) - sum(l['value'] for l in self.player['liabilities'])
        print(f"净资产：${net_worth:.2f}")
    
    def show_opportunities(self):
        print("\n=== 投资机会 ===")
        for i, opportunity in enumerate(self.opportunities, 1):
            print(f"{i}. {opportunity['name']}")
            print(f"   成本：${opportunity['cost']}")
            print(f"   预期回报：{opportunity['return']*100}%")
            print(f"   风险：{opportunity['risk']*100}%")
            print(f"   类型：{opportunity['type']}")
            if opportunity['passive_income'] > 0:
                print(f"   被动收入：{opportunity['passive_income']*100}%/月")
    
    def show_events(self):
        print("\n=== 事件 ===")
        for i, event in enumerate(self.events, 1):
            print(f"{i}. {event['name']}")
            if event['effect'] == 'financial_education':
                print(f"   效果：财务教育 +{event['value']}")
            elif event['effect'] == 'cash':
                print(f"   效果：现金 {'+' if event['value'] > 0 else ''}{event['value']}")
            elif event['effect'] == 'assets':
                print(f"   效果：资产价值 {'+' if event['value'] > 0 else ''}{event['value']*100}%")
            if event['cost'] > 0:
                print(f"   成本：${event['cost']}")
    
    def handle_investment(self):
        choice = input("请选择投资机会编号 (1-7): ")
        if choice.isdigit() and 1 <= int(choice) <= len(self.opportunities):
            opportunity = self.opportunities[int(choice)-1]
            if self.player['cash'] >= opportunity['cost']:
                self.player['cash'] -= opportunity['cost']
                if opportunity['type'] == 'asset':
                    self.player['assets'].append({
                        'name': opportunity['name'],
                        'value': opportunity['cost'],
                        'return': opportunity['return'],
                        'risk': opportunity['risk'],
                        'passive_income': opportunity['passive_income']
                    })
                    print(f"你投资了 {opportunity['name']}，花费 ${opportunity['cost']}")
                else:
                    self.player['liabilities'].append({
                        'name': opportunity['name'],
                        'value': abs(opportunity['cost']),
                        'return': opportunity['return'],
                        'passive_income': 0
                    })
                    print(f"你增加了 {opportunity['name']}，金额 ${abs(opportunity['cost'])}")
            else:
                print("现金不足，无法投资。")
        else:
            print("无效选择。")
    
    def handle_event(self):
        choice = input("请选择事件编号 (1-7): ")
        if choice.isdigit() and 1 <= int(choice) <= len(self.events):
            event = self.events[int(choice)-1]
            if self.player['cash'] >= event['cost']:
                self.player['cash'] -= event['cost']
                if event['effect'] == 'financial_education':
                    self.player['financial_education'] += event['value']
                    print(f"你参加了 {event['name']}，财务教育水平提升了 {event['value']}")
                elif event['effect'] == 'cash':
                    self.player['cash'] += event['value']
                    print(f"{event['name']} 发生了，{'获得' if event['value'] > 0 else '损失'} ${abs(event['value'])}")
                elif event['effect'] == 'assets':
                    for asset in self.player['assets']:
                        asset['value'] *= (1 + event['value'])
                    print(f"{event['name']} 发生了，资产价值{'增加' if event['value'] > 0 else '减少'}了 {abs(event['value'])*100}%")
            else:
                print("现金不足，无法处理该事件。")
        else:
            print("无效选择。")
    
    def end_turn(self):
        # 计算资产收益
        self.player['passive_income'] = 0
        for asset in self.player['assets']:
            # 随机风险因素
            risk_factor = 1 - (asset['risk'] * random.uniform(0, 1))
            asset['value'] *= (1 + asset['return'] * risk_factor)
            passive_income = asset['value'] * asset['passive_income']
            self.player['cash'] += passive_income
            self.player['passive_income'] += passive_income
        
        # 计算负债利息
        for liability in self.player['liabilities']:
            liability['value'] *= (1 + abs(liability['return']))
            interest = liability['value'] * abs(liability['return'])
            self.player['cash'] -= interest
        
        # 时间推进
        self.player['month'] += 1
        if self.player['month'] > 12:
            self.player['month'] = 1
            self.player['year'] += 1
        
        print("\n回合结束，时间推进到下一个月。")
        print(f"被动收入：${self.player['passive_income']:.2f}")
        print("资产产生了收益，负债产生了利息。")
    
    def check_financial_freedom(self):
        # 假设日常支出为500/月
        monthly_expenses = 500
        return self.player['passive_income'] >= monthly_expenses

if __name__ == "__main__":
    game = RichDadPoorDadGame()
    game.start_game()