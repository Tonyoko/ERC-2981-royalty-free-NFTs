## NFT с роялти ERC-2981 (Hardhat)

Проект демонстрирует ERC-721 NFT с поддержкой роялти по стандарту ERC-2981, ограничением общего выпуска (maxSupply) и метаданными по URI.

### Возможности
- Роялти на вторичном рынке через ERC-2981 (поддерживается маркетплейсами)
- Ограничение `maxSupply`
- `baseURI` для метаданных (`tokenURI` = baseURI + tokenId + ".json")
- Скрипты деплоя и минтинга
- Тесты для cap, роялти и URI
- Примеры метаданных и генератор metadata на Python

### Требования
- Node.js 18+
- pnpm/npm/yarn
- Python 3.10+

### Установка
```bash
pnpm install # или npm install / yarn
```

### Компиляция и тесты
```bash
pnpm run build
pnpm run test
```

### Переменные окружения
Создайте `.env` на основе `.env.example` и заполните значения:
- `RPC_URL` — RPC провайдера
- `PRIVATE_KEY` — приватный ключ деплоера
- `NFT_NAME`, `NFT_SYMBOL`, `BASE_URI`, `MAX_SUPPLY`
- `ROYALTY_RECEIVER`, `ROYALTY_FEE_BPS` (в bps, 500 = 5%)
- `CONTRACT_ADDRESS` — адрес для скрипта минтинга
- `MINT_TO`, `MINT_AMOUNT` — получатель и количество минтируемых токенов

### Скрипты
- `scripts/deploy.js` — деплой контракта
- `scripts/mint.js` — минт NFT

Примеры запуска (Hardhat network):
```bash
pnpm hardhat node &
pnpm run deploy --network localhost
pnpm run mint --network localhost
```

### Структура
- `contracts/RoyaltyNFT.sol` — смарт‑контракт ERC-721 + ERC-2981 + cap + baseURI
- `scripts/` — JS‑скрипты деплоя и минтинга; `scripts/python` — генерация метаданных
- `test/` — тесты (роялти, cap, URI)
- `metadata/examples/` — примеры JSON‑метаданных

### Метаданные
- Демо‑файлы в `metadata/examples/`
- Python‑утилита `scripts/python/generate_metadata.py` генерирует метаданные из папки изображений

### Лицензия
MIT
