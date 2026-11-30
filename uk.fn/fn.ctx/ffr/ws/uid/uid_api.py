from ninja import Router
router = Router()

@router.get("/items")
def list_items(request):
    return []

@router.put("/items/{item_id}")
def update_item(request, item_id: str, payload: dict):
    return {"id": item_id, **payload}
