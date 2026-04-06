from app import db

class Users(db.Model):
    __tablename__ = 'users'
    
    uid = db.Column(db.Integer,primary_key=True)
    email = db.Column(db.String,nullable=False,unique=True)
    password = db.Column(db.String,nullable=False)
    fullname = db.Column(db.String,nullable=False)
    contactnumber = db.Column(db.String,nullable=False)
    memberJoined = db.Column(db.String,nullable=False)
    cartId = db.Column(db.Integer, db.ForeignKey('cart.cid'), nullable=False)

    def __repr__(self):
        return ""
     
    def get_id(self):
        return self.uid

class Medicines(db.Model):
    __tablename__ = 'medicines'
    
    mid = db.Column(db.Integer, primary_key=True)
    name = db.Column(db.String, nullable=False)
    type = db.Column(db.String, nullable=False)
    price = db.Column(db.Integer, nullable=False)
    stock = db.Column(db.Integer, nullable=False)
    inStock = db.Column(db.Boolean, default=True)
    image = db.Column(db.LargeBinary, nullable=False)

    def __repr__(self):
        return ""
     
    def get_id(self):
        return self.mid

class Orders(db.Model):
    __tablename__ = 'orders'
    
    oid = db.Column(db.Integer, primary_key=True)
    uid = db.Column(db.Integer, db.ForeignKey('users.uid'), nullable=False)
    cid = db.Column(db.Integer, db.ForeignKey('cart.cid'), nullable=False)
    aid = db.Column(db.Integer, db.ForeignKey('addresses.aid',name='fk_orders_addresses_aid'), nullable=False)
    date = db.Column(db.String, nullable=False)
    status = db.Column(db.String, nullable=False)
    paymentMethod = db.Column(db.String, nullable=False)
    totalAmnt = db.Column(db.Integer, nullable=False)
    
    def __repr__(self):
        return ""
     
    def get_id(self):
        return self.oid

class Addresses(db.Model):
    __tablename__ = 'addresses'
    
    aid = db.Column(db.Integer, primary_key=True)
    uid = db.Column(db.Integer, db.ForeignKey('users.uid'), nullable=False)
    fullname = db.Column(db.String, nullable=False)
    contactno = db.Column(db.String, nullable=False)
    address = db.Column(db.String, nullable=False)
    city = db.Column(db.String, nullable=False)
    state = db.Column(db.String, nullable=False)
    pincode = db.Column(db.String, nullable=False)
    addressType = db.Column(db.String, nullable=False)
    is_default = db.Column(db.Boolean, default=False)
    
    def __repr__(self):
        return ""
     
    def get_id(self):
        return self.aid

class Cart(db.Model):
    __tablename__ = 'cart'
    
    srno = db.Column(db.Integer, primary_key=True)
    cid = db.Column(db.Integer, nullable=False)
    uid = db.Column(db.Integer, db.ForeignKey('users.uid'), nullable=False)
    mid = db.Column(db.Integer, db.ForeignKey('medicines.mid'), nullable=False)
    quantity = db.Column(db.Integer, nullable=False)

    def __repr__(self):
        return ""
     
    def get_id(self):
        return self.cid
        